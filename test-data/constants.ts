/** Work order IDs used across test scenarios */
export const WORK_ORDERS = {
  /** Standard WO used for JANIT-8804 WO Information tab tests */
  standard: '4017514',
} as const;

/** Shared timeout values (ms) — change here to apply everywhere */
export const TIMEOUTS = {
  networkIdle:  30000,
  loaderHide:   30000,
  popup:        30000,
  tab:          30000,
  mssoVisible:  15000,
  kmsiVisible:  10000,
  menuItem:     10000,
  field:        10000,
  shortField:    5000,
} as const;

/** API URL fragments referenced in network assertions */
export const API_FRAGMENTS = {
  menuSecurityKey:   'get-menu-security-key',
  woInformation:     'get-work-order-information-by-order-num',
  createOrderNotes:  'create-order-notes',
  getOrderNotes:     'get-order-notes-by-order-number',
} as const;

/** Note types used for JANIT-8794 TinyMCE underline formatting tests */
export const NOTE_TYPES = {
  general: 'GENERAL',
} as const;

/** Document types used for JANIT-8794 TinyMCE underline formatting tests (Documents tab) */
export const DOCUMENT_TYPES = {
  general: 'General',
} as const;

/** JWT / auth error strings used in console and response body assertions */
export const ERROR_STRINGS = {
  idx12709:     'IDX12709',
  jwtMalformed: 'JWT is not well formed',
} as const;

/** Selectors that are shared across multiple page contexts */
export const SELECTORS = {
  loader: '.MuiBackdrop-root > .MuiCircularProgress-root > .MuiCircularProgress-svg',
} as const;
