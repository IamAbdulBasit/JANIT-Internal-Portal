import { Page, BrowserContext, Response } from '@playwright/test';

export interface FailedApiCall {
  url: string;
  status: number;
}

export interface ResponseBodyCapture {
  url: string;
  bodyText: string;
}

/**
 * Attaches a request listener to the context and returns the collector array.
 * Every URL that fires a request is pushed into the returned array.
 */
export function captureRequests(context: BrowserContext): string[] {
  const urls: string[] = [];
  context.on('request', (req) => urls.push(req.url()));
  return urls;
}

/**
 * Attaches a request listener to the page (not context) and returns the collector array.
 * Use when you need page-scoped request capture that starts after a specific action.
 */
export function capturePageRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on('request', (req) => urls.push(req.url()));
  return urls;
}

/**
 * Attaches a console error listener to the page and returns the collector array.
 */
export function captureConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  return errors;
}

/**
 * Attaches response listeners that collect:
 *   - failedCalls: non-2xx responses
 *   - jwtErrorBodies: responses whose body contains IDX12709 / JWT error strings
 */
export function captureFailedResponses(context: BrowserContext): {
  failedCalls: FailedApiCall[];
  jwtErrorBodies: ResponseBodyCapture[];
} {
  const failedCalls: FailedApiCall[] = [];
  const jwtErrorBodies: ResponseBodyCapture[] = [];

  context.on('response', async (response: Response) => {
    if (!response.ok()) {
      failedCalls.push({ url: response.url(), status: response.status() });
    }
    try {
      const text = await response.text();
      if (text.includes('IDX12709') || text.includes('JWT is not well formed')) {
        jwtErrorBodies.push({ url: response.url(), bodyText: text });
      }
    } catch {
      // Body not readable — skip
    }
  });

  return { failedCalls, jwtErrorBodies };
}

/**
 * Attaches a response listener for a specific URL fragment and counts failures.
 */
export function captureEndpointFailures(context: BrowserContext, urlFragment: string): { count: number } {
  const counter = { count: 0 };
  context.on('response', async (response: Response) => {
    if (response.url().includes(urlFragment) && !response.ok()) {
      counter.count++;
    }
  });
  return counter;
}

/** Returns true if any captured URL includes the given fragment. */
export function hasRequestMatching(urls: string[], fragment: string): boolean {
  return urls.some(url => url.includes(fragment));
}

/** Returns true if any console error message includes the given text. */
export function hasConsoleErrorMatching(errors: string[], ...fragments: string[]): boolean {
  return errors.some(msg => fragments.some(f => msg.includes(f)));
}
