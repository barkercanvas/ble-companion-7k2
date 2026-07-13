/* ============================================================================
   SAMPLE SCRIPT — REHEARSAL LAYER (rev. 2 — rehearsal-developed delivery)
   ----------------------------------------------------------------------------
   PROVENANCE. This file is a FACILITATION AID, not canonical Ecology content.
   It provides suggested spoken wording ("Sample delivery") for each workshop
   beat. The structure is governed by Presenter Script v0.3; the delivery
   wording reflects refinements developed through rehearsal since v0.3.
   Lines flagged v:true are verbatim in the governing sources (canonical
   questions, anchor sentences, canonical grammar, the judgement scale).
   Rehearsal-revised wording is deliberately NOT flagged verbatim unless it
   appears exactly in an updated governing presenter script.

   SINGLE-SOURCE RELATIONSHIP. Each beat is keyed by `section` to
   CONFIG.sections in config.js, which remains the one authoritative source
   for gates, Explorer actions, essential ideas, anchors, recovery lines and
   compressible material. This file adds ONLY beat titles, sample spoken
   wording and staging notes.
   ========================================================================== */
const SCRIPT_BEATS = [

  /* ---------------------------------------------- 0:00 Opening reflection */
  { section: "reflect", title: "Welcome and the turn to purpose",
    say: [
      { t: "We are going to spend ninety minutes considering one important question about teaching and learning at Barker." },
      { t: "At the heart of the proposed Learning Ecology is purpose, so that is where we will begin." }
    ],
    note: "Full tree visible, unhighlighted. Workbooks closed for now." },

  { section: "reflect", title: "The purpose reflection",
    say: [
      { t: "Think of a moment when you became deeply aware of why something you were learning truly mattered. Perhaps you can recall witnessing that moment for one of your students." },
      { t: "… Hold 30–40 seconds. The silence is doing work the words can't." },
      { t: "What changed? What did that awareness unlock in the way you—or they—attended, participated or persisted in the learning?" },
      { t: "Keep that example in mind. We will return to it at the end." }
    ],
    note: "Suggested spoken wording (rehearsal-revised). The workbook carries the printed reflection; this framing allows personal or classroom recall." },

  /* ------------------------------------------------------ 2:00 Wonderment */
  { section: "wonderment", title: "The bridge, and opening the unit",
    say: [
      { t: "I will use examples from the discipline I know best. You do not need to concentrate on the specific musical detail. Pay attention instead to what gives the learning direction, what students are being inducted into, and how the teaching is shaped as the learning develops." },
      { t: "Both examples come from Year 7 Music. The first is a unit called Wonderment. Students consider how music can represent a place, idea or experience, before composing a piece connected to a place that has personal meaning for them." },
      { t: "This is more than a composition exercise. Its purpose is to help students recognise music as a form of human expression—a way of shaping and communicating something meaningful about a place and what it evokes. It is that purpose that gives the unit direction." }
    ],
    note: "Stories → Wonderment. Purpose lights first — and stays lit as everything else gathers around it." },

  { section: "wonderment", title: "Something to think with",
    say: [
      { t: "But before students could compose with agency, they needed something to think with. The teacher modelled how other composers had represented places through music and explicitly taught concepts such as ostinato, drone and melodic shape." },
      { t: "Students were then guided to identify where these tools were being used, explain their effects and justify the choices composers had made. By this point, they had developed a language and a repertoire of ideas they could begin drawing upon as they planned their own compositions." }
    ],
    note: "→ through M2–M3. Deep Intellectual Roots joins Purpose." },

  { section: "wonderment", title: "What remained · how control moved",
    say: [
      { t: "As the unit developed, the question became whether that learning remained available — whether students could continue to recognise, discuss and use those ideas when the music, task or context changed." },
      { t: "The teacher continued to move responsively among Orient, Model, Guide, Question and Challenge, while students increasingly made and justified musical choices." }
    ],
    note: "→ M4 (Durable Learning joins), → M5 (Gradual Release joins)." },

  { section: "wonderment", title: "The response — and the reveal",
    say: [
      { t: "Students then brought the learning to bear in a composition connected to a place that mattered to them. Their response was musical: choosing, shaping and explaining what the music would express." },
      { t: "The important point is that I did not begin with this tree and manufacture a unit to fit it. The example came first." },
      { t: "The tree was there all along.", v: true },
      { t: "The Ecology did not create the unit. It helped reveal and strengthen the learning already within it." }
    ],
    note: "→ M6 (Called to Respond joins), then → the finale: the whole unweighted tree returns with the insight in the panel. Let it hold 5–10 seconds." },

  /* ----------------------------------------------- 9:00 From Sound to Shape */
  { section: "s2s", title: "The counter-turn",
    say: [
      { t: "There is, however, a problem with my example — and you've probably spotted it. Wonderment is easy to admire. It is rich in inquiry, judgement, creativity, purpose and increasing student agency. If the Ecology only explains units like that, it is not yet a trustworthy architecture." },
      { t: "So let us move to something much more ordinary. Tuesday morning. Period two. Year 7 Music. Three notes." }
    ],
    note: "Speak this over the whole visible tree before opening the second story." },

  { section: "s2s", title: "Three notes — and a real purpose",
    say: [
      { t: "E–D–C. Mi–re–do. High, middle, low. That is the melodic content of the lesson: a short spiritual called Who's That Yonder." },
      { t: "Its immediate purpose is to help students hear, sing, name and represent the melodic pattern accurately. Alongside this is an authentic disciplinary and formative purpose: access to musical language, participation in singing as a shared human practice and growing confidence to take part." },
      { t: "The purpose is not artificially moralised. The lesson does not need an invented social message." }
    ],
    note: "Stories → Sound to Shape. Purpose then Deep Intellectual Roots light at M2." },

  { section: "s2s", title: "Sound before symbol",
    say: [
      { t: "The teacher sings the melody twice. The students sing it. They reconnect rhythm names, clap the rhythm, use solfa and hand signs, and name the pitches. Sound comes before symbol." },
      { t: "Then the melody becomes visible: students identify high, middle and low, and draw the descending contour. The sound becomes a shape." }
    ],
    note: "→ M3–M5. Keep the musical detail concise — the educational purpose is the important thing." },

  { section: "s2s", title: "The evidence hinge",
    say: [
      { t: "Mid-lesson, the teacher is gathering evidence continuously: listening to singing, watching hand signs, noticing drawings, checking whether students can connect sound, gesture and symbol." },
      { t: "A hand that does not descend with the melody may indicate several things. The pitch relationship may not yet be secure. The student may understand the sound but not coordinate the gesture. The evidence is real, but its meaning is not automatic." },
      { t: "Evidence does not interpret itself.", v: true },
      { t: "The professional question is: What does this learning require me to do now?", v: true }
    ],
    note: "→ M6. Slow down — this beat is the hinge of the morning." },

  { section: "s2s", title: "Two moves, one object",
    say: [
      { t: "For one learner, the teacher may change the representation while keeping the musical object stable. For another, the same three-note object can carry greater disciplinary demand: a round, harmonisation, retrograde, inversion or transposition." },
      { t: "Same three notes. Different intellectual stretch. The learning object remains common; the response changes according to the evidence and the demand." },
      { t: "Gradual Release is operating here across minutes, not as a fixed sequence. Attend and Practise carry most of the lesson. Inquire is light. Knowledge and Skill are prominent. None of that makes the learning shallow." },
      { t: "And I want to be honest about which is which: the practice is real. The lens is ours." }
    ],
    note: "→ M7 — Responsive and Challenge light with Teacher Actions." },

  { section: "s2s", title: "The second return",
    say: [
      { t: "This was an ordinary foundational lesson. Yet it was still purpose-centred. The lesson was doing more than securing three notes. It was cultivating access to the discipline and contributing to students' confidence to participate in music as a human form of expression." },
      { t: "The two examples operate at different scales. The pedagogies differ. The timescales differ. The degree of student control differs. The educational direction remains coherent." },
      { t: "The tree was there too.", v: true }
    ],
    note: "→ M8–M9, then return to the whole tree." },

  /* --------------------------------------- 18:00 Story comparison / return */
  { section: "compare", title: "Recognition — and the purpose guardrail",
    say: [
      { t: "Look again at the learning you recalled at the beginning. The question was not simply whether it was memorable. It was when and how its purpose became visible — and what that changed." },
      { t: "The Ecology begins from the proposition that purpose gives learning direction. It does not require every lesson to display an overt life application, and it does not ask teachers to invent a deeper purpose where none is authentically present." },
      { t: "The questions are simpler than that. Why is this learning worth cultivating? What does it make possible? What might it enable students to notice, understand, judge, create or participate in?" },
      { t: "Excellent learning already exists across Barker, in many forms. The project is not proposing to introduce excellent teaching. It is asking whether we now have a sufficiently trustworthy shared language for recognising, discussing and strengthening it." },
      { t: "Two very different lessons. One tree. That is the claim on the table." }
    ],
    note: "E — the plain full tree. Nothing else on screen." },

  /* ------------------------------------------------ 20:00 Governing question */
  { section: "question", title: "The governing question",
    say: [
      { t: "So this is the question for the morning:" },
      { t: "Is this the kind of learning we want Barker to cultivate, and if so, does the Barker Learning Ecology provide a trustworthy language and architecture for cultivating it together?", v: true },
      { t: "There are two judgements inside it. First: is this the educational direction we believe Barker should pursue? Second: is this language and architecture strong enough to help us pursue it coherently, while preserving professional judgement and disciplinary difference?" },
      { t: "The workbook exists to help you form that judgement." }
    ],
    note: "Say it before showing it. Q — the question rises over the tree; the second half arrives a breath behind. This moment is two minutes and must breathe." },

  /* ------------------------------------------------- 22:00 Four Perspectives */
  { section: "perspectives", title: "The turn to naming",
    say: [
      { t: "For the first twenty minutes, we used the Ecology as a language of professional noticing. We saw two very different forms of learning and asked what gave each one direction, what intellectual depth it required, how teaching responded to evidence and how control moved." },
      { t: "Now we need to test whether that language is trustworthy. These are not four separate initiatives. They are four views of one educational vision — and purpose-centred learning is not simply the first item in the sequence. It is the organising thread that gives the other three their direction." },
      { t: "The screen will help us navigate. The workbook is the record of your judgement. Section-by-section judgements are provisional; the final judgement comes after the whole architecture has been considered." }
    ],
    note: "Return to the whole tree while making the turn; ask the room to open the workbook." },

  { section: "perspectives", title: "Perspective 1 · Purpose-centred learning (until 0:29)",
    say: [
      { t: "Purpose places teacher expertise and student agency within a larger account of what learning is for. It is not simply a hook, relevance statement or motivational device. Purpose gives educational direction." },
      { t: "Purpose may operate at different registers — immediate and practical; disciplinary; formative. These are nested possibilities, not three compulsory layers in every lesson. The teacher should illuminate authentic purpose and never fabricate it." },
      { t: "In Wonderment, the purpose became visible through representation, judgement and composition. In From Sound to Shape, it was carried through access, participation and confidence. Now test it beyond Music — against your own part of the School." }
    ],
    note: "Perspectives → Purpose-centred. Space for the judge state when the room turns to the workbook. Individual thinking, paired discussion, minimal harvest. Hold judgements provisionally." },

  { section: "perspectives", title: "Perspective 2 · The Ecology — A · Shared paradigm and cultivation (0:29–0:38)",
    say: [
      { t: "The two stories look very different, but the Ecology helps us recognise the quality of both. It is not a single teaching method or a prescription for what every lesson should look like. It gives us a shared language for understanding, cultivating and discussing excellent learning across Barker." },
      { t: "Its central metaphor is cultivation. The tree represents the learning process, not the student. Teachers do not simply deliver learning, and students do not discover it alone. Learning grows as teachers and students participate in deliberately cultivated intellectual, relational and cultural conditions over time." }
    ],
    note: "Perspectives → Ecology (the tree itself). Beats A–C together should take about three minutes spoken, leaving the rest of the gate for leadership discussion." },

  { section: "perspectives", title: "Perspective 2 · The Ecology — B · From roots to flourishing",
    say: [
      { t: "At the top of the Ecology is Flourishing: the long-term telos towards which the whole Ecology is directed. It is not something produced by one lesson or assessed at the end of a unit." },
      { t: "Head, Heart and Hands—Cultivating Knowledge, Cultivating Love and Cultivating Skill—are ever-present and interwoven dimensions of learning, not stages. Across time, the Ecology contributes towards Capacity, Character and Confidence. These are enduring whole-Ecology outcomes, not another set of unit assessment criteria." },
      { t: "The roots name the deep intellectual foundations: Knowledge, Skill, Understanding, Judgement and Purpose. The trunk names Durable Learning: learning that remains retained, connected, transferable and available to be brought to bear." },
      { t: "The Barker Values are the visible fruits through which this formation is expressed." }
    ],
    note: "Name the Values briefly as fruits — do not turn this into a detailed tour of all five." },

  { section: "perspectives", title: "Perspective 2 · The Ecology — C · Environment, response and coherence",
    say: [
      { t: "All of this takes place within a Shared Environment:" },
      { t: "Your actions shape our learning.", v: true },
      { t: "Attention, participation, effort, relationships and habits change what becomes possible for everyone in the room." },
      { t: "The Ecology is oriented towards being Called to Respond—to knowledge, our world and one another. This does not always begin with action. It may begin in seeing more clearly, listening more carefully, understanding more deeply or taking a considered position. Called to Respond is the deeper orientation of the Ecology; Respond is one of the Student Actions." },
      { t: "The Ecology therefore seeks coherence without conformity: one educational grammar capable of recognising many different forms of excellent practice. Take the time this section requires. I want to hear significant support, a genuine conceptual concern, or a refinement that would materially strengthen the model. The workbook can hold the rest." }
    ],
    note: "Space for the judge state as the room turns to the workbook. Selective harvest — distinguish conceptual concerns from wording refinements." },

  { section: "perspectives", title: "Perspective 3 · The Framework — A · The instructional architecture (0:38–0:47)",
    say: [
      { t: "The Framework is the instructional architecture within the Ecology. Its elements are not compulsory lesson stages." },
      { t: "The roots help us diagnose intellectual depth: what students need to know, do, understand, judge and recognise as worthwhile." },
      { t: "Within the Framework, the three trunk strands and Gradual Release play distinct but interrelated roles. Purpose provides direction. Challenge provides calibrated intellectual stretch. Responsive is the organising logic of teacher action. Gradual Release provides developmental movement. These are functions, not a sequence." },
      { t: "Gradual Release is responsive and reversible. It does not mean that the teacher simply withdraws." }
    ],
    note: "Perspectives → Framework. Beats A–B together about two and a half minutes spoken, leaving the gate for discussion. Expect the richest conversation of the morning here; protect it." },

  { section: "perspectives", title: "Perspective 3 · The Framework — B · Actions, environment and evidence",
    say: [
      { t: "The teacher moves responsively among five recurring actions: Orient, Model, Guide, Question and Challenge. These are professional positions, not five stages required in every lesson." },
      { t: "Students participate through Attend, Practise, Inquire, Reflect and Respond. These are not a compulsory sequence or a collection of behaviour slogans. Different actions may be more or less prominent according to what the learning requires." },
      { t: "The Student Actions provide moments and vantage points through which evidence can be gathered. The Intellectual Foundations help the teacher interpret what that evidence is evidence of. Evidence then informs professional judgement about what the learning requires next." },
      { t: "All of this occurs within the Shared Environment, because individual actions change the collective conditions for learning. The Framework must be able to explain both Wonderment and From Sound to Shape without flattening either one." }
    ],
    note: "Space for the judge state; the workbook question is whether this is clear and useful enough without becoming a script or checklist." },

  { section: "perspectives", title: "Perspective 4 · The Continuum (0:47–0:53)",
    say: [
      { t: "The Continuum is the Pre-K–12 bridge. It describes how inquiry changes as students develop deeper relationships with knowledge, disciplinary ways of knowing, our world and one another." },
      { t: "Inquiry and explicit teaching are not rival philosophies. Inquiry grows from and is strengthened by knowledge, modelling, practice and disciplinary formation. The Continuum is not a sequence that forces every subject or stage into the same form." },
      { t: "Major issues only: does it provide a credible bridge between Junior School inquiry and Secondary disciplinary learning?" },
      { t: "One practical point before we turn: this language is not intended to remain on a poster. The tool we have used this morning is an early expression of how staff might explore the Ecology. It is not the project itself — it is one way the project can become usable." }
    ],
    note: "Perspectives → Continuum. Short discussion. If behind, this is the approved compression: judgements only." },

  /* -------------------------------------------------- 53:00 Implementation */
  { section: "implementation", title: "The turn to leading",
    say: [
      { t: "The first act asked us to see. The second asked whether the language is trustworthy. The final act asks the question only this room can answer: if this is broadly the right direction, what does responsible implementation require from Leadership?" },
      { t: "Learning is cultivated. It cannot simply be installed. Teachers cultivate learning in classrooms. Leadership cultivates the organisational conditions within which teachers can do that work well." },
      { t: "From here, I want to listen more than I speak." }
    ],
    note: "Return to the full tree for the turn, then Implementation → Domains." },

  { section: "implementation", title: "Priority Practice Domains (0:53–0:59)",
    say: [
      { t: "Where should this become visible first? These domains are not six new initiatives. They are places where the Ecology may bring coherence to work already underway." },
      { t: "Which domains should be foregrounded — and why?" }
    ],
    note: "Discussion; capture only significant priorities." },

  { section: "implementation", title: "Strategic Pillars (0:59–1:05)",
    say: [
      { t: "The pillars describe the organisational domains through which the project would be supported. Are these the right pillars? Is anything missing or too broad? And — the one I most want your instinct on — which pillar carries the greatest implementation risk?" }
    ],
    note: "Implementation → Pillars. If behind, walk the pillars as one move rather than three." },

  { section: "implementation", title: "Pilots and Waves (1:05–1:12)",
    say: [
      { t: "The pilots are intended to help us learn before scaling. The waves protect focus: not everything at once, not everything everywhere, and no assumption that participation alone is evidence of impact." },
      { t: "Which pilots are the right places to learn first? What must be ready before 2027? What evidence would justify extension?" }
    ],
    note: "Implementation → Pilots, then Rhythm shown rather than narrated." },

  /* --------------------------------------------- 72:00 Leadership conditions */
  { section: "conditions", title: "What Leadership must cultivate and protect",
    say: [
      { t: "This is the question the implementation discussion has been moving towards:" },
      { t: "If this work is to flourish, what must Leadership cultivate and protect?", v: true },
      { t: "Consider time and rhythm, communication, middle leadership, professional learning, pruning, evidence, governance and protection from compliance drift. What must we protect? What must we resource? What must we prune or clarify?" }
    ],
    note: "Scribe at the A3 sheet — record the room's language accurately; it feeds your synthesis. Allow the discussion to run. Capture window while pairs talk." },

  /* ------------------------------------------------- 78:00 Final judgement */
  { section: "judgement", title: "The four determinations",
    say: [
      { t: "Let me put the morning's question into four determinations. Is the educational direction sound? Is the conceptual architecture trustworthy? Is the work ready to continue through staged pilots and refinement? And what organisational conditions must Leadership cultivate?" },
      { t: "The final pages of the workbook record your considered judgement today. For each part of the architecture:" },
      { t: "Endorse · Endorse with refinement · Pilot first · Revise", v: true },
      { t: "This is not a claim that every element is permanently settled. It is a decision about whether there is sufficient shared confidence to proceed, and on what conditions." }
    ],
    note: "Implementation → Decision · Space for the scale. Circulate without influencing responses — approximately four minutes. THIS SILENCE IS YOUR SYNTHESIS WINDOW: phone → Synthesise → curate → Copy." },

  /* ------------------------------------------ 84:00 Synthesis & closing return */
  { section: "synthesis", title: "The return — two stories, one reflection",
    say: [
      { t: "We began with two very different forms of learning. One was a rich unit in which students used disciplinary knowledge and judgement to create a musical response. The other was a highly explicit foundational lesson that gave students access to musical hearing, singing and representation." },
      { t: "The claim of the Ecology is not that those examples should look the same. It is that they can share a coherent educational grammar without losing their difference. Purpose gave each one direction." },
      { t: "Return one last time to the moment you recalled at the beginning. What changed when the purpose of that learning became visible? The claim is not that every purposeful learning experience should look the same. It is that purpose gives learning direction and changes how learners attend, persist, judge and respond." }
    ],
    note: "Return to the full tree; the two-story memory pair if useful." },

  { section: "synthesis", title: "The collective mirror",
    say: [
      { t: "Before we finish — you have spent the morning judging this work. Let me try to reflect back what this room has said." },
      { t: "… Walk the three columns briefly, in the room's own words." },
      { t: "Does this fairly represent what we have heard?", v: true }
    ],
    note: "Board tab: Cmd+2 → Space reveals the columns → walk them → Space raises the question. The reflect-back is the one part of the script no one can write in advance — name significant refinements or unresolved issues honestly rather than forcing unanimity. Then Cmd+1 back to the Explorer." },

  /* ------------------------------------------------------------ 90:00 Finish */
  { section: "finish", title: "The workshop as Ecology — and the close",
    say: [
      { t: "We have also, in a modest way, participated in the Ecology ourselves. We attended. We worked with a common language. We inquired together. We reflected. And now we are being asked to respond through leadership judgement." },
      { t: "One thing has already happened in this room: ninety minutes of noticing, testing and discussing learning in a common language. That is what is on offer. Not a single pedagogy. Not a finished set of tools. A shared educational language capable of strengthening Barker's collective judgement over time." },
      { t: "So — the question we started with." },
      { t: "Is this the kind of learning we want Barker to cultivate, and if so, does the Barker Learning Ecology provide a trustworthy language and architecture for cultivating it together?", v: true },
      { t: "Thank you for the seriousness of the judgement you have brought to this work. What happens next will be shaped by what is recorded in the workbooks, the implementation conditions named here and the questions that remain open." }
    ],
    note: "Q for the question's return, then Explorer → R — the plain full tree holds as workbooks close. Do not advance past it. (An A cascade is optional, only if the morning has earned it.)" }
];
if (typeof module !== "undefined") module.exports = SCRIPT_BEATS;
