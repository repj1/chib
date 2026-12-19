/* ==================================================
   CHIB'S LOCOMOTION LOG

   Joseph sends wheel-rotation counts; they are recorded here.
   Append the newest night at the END of the list as
     { d: "YYYY-MM-DD", s: <steps> },
   keeping the 10 most recent entries.
   Also append every night to history.js (FULL_LOG),
   which keeps the complete archive and is never trimmed.
================================================== */

var STEP_LOG = [
  { d: "2026-12-09", s: 1, n: "*" },
  { d: "2026-12-10", s: 0 },
  { d: "2026-12-11", s: 127 },
  { d: "2026-12-12", s: 0 },
  { d: "2026-12-13", s: 0 },
  { d: "2026-12-14", s: 0 },
  { d: "2026-12-15", s: 0 },
  { d: "2026-12-16", s: 0 },
  { d: "2026-12-17", s: 0 },
  { d: "2026-12-18", s: 0 }
];
