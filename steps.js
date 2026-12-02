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
  { d: "2026-11-22", s: 974 },
  { d: "2026-11-23", s: 611 },
  { d: "2026-11-24", s: 748 },
  { d: "2026-11-25", s: 1225 },
  { d: "2026-11-26", s: 501 },
  { d: "2026-11-27", s: 420 },
  { d: "2026-11-28", s: 862 },
  { d: "2026-11-29", s: 721 },
  { d: "2026-11-30", s: 754 },
  { d: "2026-12-01", s: 1072 }
];
