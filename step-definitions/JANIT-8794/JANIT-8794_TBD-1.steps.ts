// step-definitions/JANIT-8794/JANIT-8794_TBD-1.steps.ts
//
// TC1's scenario uses only shared steps (Given the user is on the Notes tab for WO 4017514,
// When the user adds a note with underlined text, Then the saved note content
// contains/does not contain a tag in place of the underline) which are all defined once in
// shared.steps.ts (also reused by TC3, JANIT-8794_TBD-3, since it has identical wording).
// No TC1-specific step definitions are needed. Kept as an empty module (not deleted) per the
// project's file-naming convention of one .steps.ts per .feature file.
export {};
