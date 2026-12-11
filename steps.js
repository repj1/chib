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
  { d: "2026-11-29", s: 721 },
  { d: "2026-11-30", s: 754 },
  { d: "2026-12-01", s: 1072 },
  { d: "2026-12-02", s: 577 },
  { d: "2026-12-03", s: 632 },
  { d: "2026-12-04", s: 478 },
  { d: "2026-12-05", s: 231 },
  { d: "2026-12-07", s: 144, n: "*" },
  { d: "2026-12-08", s: 30, n: "*" },
  { d: "2026-12-09", s: 1, n: "*" }
];
