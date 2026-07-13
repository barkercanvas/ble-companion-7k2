/* ============================================================================
   PRESENTER'S COMPANION — CONFIGURATION
   Barker Learning Ecology · Leadership Consultation · Non-canonical tool
   ----------------------------------------------------------------------------
   Everything the presenter may want to adjust lives here: the hard timing
   gates, internal marks, and the beat content for Rehearse / Live / the A5
   card. Edit and redeploy; no other file needs touching.
   Times are minutes from workshop start. Gates are the approved hard gates;
   internal marks (inside Perspectives and Implementation) guide drift and
   compression advice but are not shown as sections on the Live screen.
   ========================================================================== */
const CONFIG = {
  workshopTitle: "The Learning Ecology — Leadership Consultation",
  totalMinutes: 90,

  publicHeadings: [
    { id: "affirm",  title: "What we affirm" },
    { id: "refine",  title: "What requires refinement or further testing" },
    { id: "protect", title: "What Leadership must protect" }
  ],
  categoryMap: { support: "affirm", refine: "refine", risk: "refine", condition: "protect" },
  categories: [
    { id: "support",   label: "Support",   long: "Strong support" },
    { id: "refine",    label: "Refine",    long: "Refinement" },
    { id: "risk",      label: "Risk",      long: "Risk / unresolved" },
    { id: "condition", label: "Condition", long: "Leadership condition" }
  ],
  limits: { perHeading: 4, total: 12, quotesPerHeading: 1 },
  fairnessQuestion: "Does this fairly represent what we have heard?",

  /* ------------------------------------------------------------------ beats
     start        minutes from 0
     label        Live screen + card name
     explorer     what to do on the Leadership Explorer
     essential    the one idea this section must land
     anchor       must-land line(s), spoken as written
     recovery     one sentence to re-enter after discussion drifts
     compress     what can safely be dropped or shortened when behind
     internal     sub-marks (guidance only; never crowd the Live screen)   */
  sections: [
    { id: "reflect", start: 0, label: "Opening reflection",
      explorer: "Opening → Reflection (scrim rises over the tree)",
      essential: "Purpose is the thread — the morning opens inside it.",
      anchor: "Think of a moment when you became deeply aware of why something you were learning truly mattered — when you recognised its purpose beyond completing the task, passing the assessment or satisfying the teacher. … How did that awareness change the way you engaged with the learning?",
      recovery: "Hold the silence — the question does the work.",
      compress: "Shorten the share-back; the reflection itself is not cut." },

    { id: "wonderment", start: 2, label: "Wonderment",
      explorer: "Stories → Wonderment · → step moments · panel carries the prompts",
      essential: "A rich inquiry unit. Purpose lights first; the regions gather around it as the unit unfolds.",
      anchor: "The tree was there all along.",
      recovery: "Let's bring that back to the tree.",
      compress: "Walk M3 (Where the language lived) briefly — its panel text carries the detail." },

    { id: "s2s", start: 9, label: "From Sound to Shape",
      explorer: "Stories → Sound to Shape · → M1–M9 · Space for judge state where mapped",
      essential: "A single explicit foundational lesson — equally excellent, equally explained.",
      anchor: "Evidence does not interpret itself. The teacher watches, listens and checks again before acting.",
      recovery: "What does the evidence in the room tell the teacher to do next?",
      compress: "M3 and M8 walked in a sentence each; never cut M6–M7 (the evidence pivot)." },

    { id: "compare", start: 18, label: "Story comparison · return to tree",
      explorer: "E — return to the plain full tree",
      essential: "Two opposite forms of excellent learning; one shared language explains both.",
      anchor: "Two very different lessons. One tree. That is the claim on the table.",
      recovery: "Different forms — same language.",
      compress: "Fold the comparison into the set-up of the governing question." },

    { id: "question", start: 20, label: "Governing question",
      explorer: "Q — the question rises over the tree",
      essential: "Judgement is invited, not assent.",
      anchor: "Is this the kind of learning we want Barker to cultivate — and if so, does the Barker Learning Ecology provide a trustworthy language and architecture for cultivating it together?",
      recovery: "This is the question everything this morning serves.",
      compress: "Nothing — this moment is two minutes and must breathe." },

    { id: "perspectives", start: 22, label: "Four Perspectives",
      explorer: "Perspectives → Purpose-centred · Ecology · Framework · Continuum — Space for each judge state",
      essential: "Four views of one educational vision — not four initiatives.",
      anchor: "Purpose-centred learning asks what education is for. The Ecology asks what we are seeking to cultivate. The Framework asks how it is cultivated in classrooms. The Continuum asks how inquiry develops coherently across Barker.",
      recovery: "Which perspective does that observation live in? Let's take it there.",
      compress: "Continuum harvest becomes judgements-only (saves ~3 min); never compress Purpose-centred.",
      internal: [ { at: 29, label: "→ Ecology" }, { at: 38, label: "→ Framework" },
                  { at: 47, label: "→ Continuum" } ] },

    { id: "implementation", start: 53, label: "Implementation",
      explorer: "Implementation → Domains · Pillars · Pilots · Rhythm",
      essential: "The natural continuation of the stories: teachers cultivate learning; leadership cultivates the conditions.",
      anchor: "If we believe this educational direction — how do we cultivate it responsibly?",
      recovery: "Back to the question: what would this need in order to flourish?",
      compress: "Pillars walked as one move rather than three; Rhythm shown, not narrated.",
      internal: [ { at: 59, label: "→ Pillars" }, { at: 65, label: "→ Pilots & Rhythm" } ] },

    { id: "conditions", start: 72, label: "Leadership conditions",
      explorer: "Implementation → Conditions — scribe at the A3 sheet",
      essential: "The room names what it must protect. Capture window while pairs talk.",
      anchor: "If this work is to flourish, what must Leadership cultivate and protect?",
      recovery: "Name the condition, not the objection.",
      compress: "Cap the harvest at four conditions; the A3 sheet holds the rest." },

    { id: "judgement", start: 78, label: "Final judgement",
      explorer: "Implementation → Decision · Space — the endorsement scale",
      essential: "Silent writing. The room judges — and this is YOUR synthesis window (phone → Synthesise).",
      anchor: "Endorse · Endorse with refinement · Pilot first · Revise",
      recovery: "The workbook holds your judgement — take the minutes it deserves.",
      compress: "Nothing — the silence is the point, and it is your preparation time." },

    { id: "synthesis", start: 84, label: "Synthesis & closing return",
      explorer: "Board tab: Cmd+V behind the curtain · Space to reveal · Space for the question — then back to the Explorer tab",
      essential: "The room hears its own thinking, in its own words. Then the tree, alone.",
      anchor: "Does this fairly represent what we have heard?",
      recovery: "Read the starred lines — the words are theirs, not mine.",
      compress: "Skip the Board entirely and speak the synthesis from the phone." },

    { id: "finish", start: 90, label: "Finish",
      explorer: "Explorer → R — the plain full tree",
      essential: "End on the tree.",
      anchor: "A shared educational language capable of strengthening Barker\u2019s collective judgement over time.",
      recovery: "—", compress: "—" }
  ]
};
if (typeof module !== "undefined") module.exports = CONFIG;
