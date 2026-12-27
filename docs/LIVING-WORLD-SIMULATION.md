# OYL — Living World Simulation & Adaptive Development

**Status:** Approved product direction; design specification for future implementation  
**Related documents:** [PRD](./PRD.md) · [Product Strategy](./PRODUCT-STRATEGY.md) · [Roadmap](./ROADMAP.md)

## 1. Purpose

OYL's fantasy story is not a fixed story with the user's name inserted. It is a personalized, evolving simulation whose characters, setting, conflicts, opportunities, relationships, and chapters are shaped by the user's chosen goals, interests, real-life actions, progress, and changing priorities.

The fantasy world is a meaningful reflection of the user's journey. It is also an enjoyable story experience in its own right. It must never become a source of pressure that competes with real life.

**Design principle: One real life, one unique evolving story, connected by meaningful actions.**

## 2. Personalization inputs

The story engine may use only relevant information the user has chosen to provide or permit:

- Current situation and broad life stage.
- Selected life areas and personal interests.
- User-defined goals and priorities.
- Current skills, experience, and preferred challenges.
- Habits, tasks, milestones, and verified completion records.
- User-approved story preferences and character interactions.
- Important past story events and relationships.

The user can correct assumptions, change goals, revise preferences, pause a story thread, or reset the fictional story without deleting real-life records.

Do not infer sensitive traits or invent personal facts. Ask only when a missing detail materially changes the story.

## 3. Unique world and evolving identity

Each user receives a distinct story configuration. The world should be generated from a coherent set of world rules, not improvised inconsistently on every visit.

A user's character follows a **hybrid identity model**:

- One primary current identity provides narrative coherence (for example, student, apprentice, merchant, scholar, artisan, explorer).
- Multiple interests, skills, and responsibilities can develop at the same time.
- Career, social standing, responsibilities, and narrative role can evolve as the user's real goals and progress change.
- A student can later become an inventor, merchant, researcher, leader, or pursue another direction.
- The character must not be locked permanently into the first onboarding choice.

Life paths are starting contexts, not rigid classes. The user's real-life ambition informs the story, but OYL must not assume that a user who selects a business goal has already started a business.

## 4. Real-life action to story mapping

Every mapped story event must preserve the meaning of the real-life action. AI may translate the context into fantasy language, but it must not fabricate completion or claim that a fictional action proves real-world ability.

Examples:

| Real-life activity | Possible fantasy reflection |
|---|---|
| Study mathematics | Attend an academy lesson or solve an applied scholarly problem |
| Practice programming | Study runic engineering or build a magical mechanism |
| Exercise | Complete physical or adventurer training |
| Practice communication | Speak with guild members or resolve a diplomatic misunderstanding |
| Learn sales concepts | Understand a customer's needs in a merchant scenario |
| Work on an approved business task | Advance a trade-guild project |
| Read and reflect | Research in a library or consult an archive |
| Rest day | Rest, recover, socialize, or enjoy a quiet scene |

Mapping rules:

1. A real task is the source of truth; the story is its narrative representation.
2. Completion triggers only the corresponding story event.
3. Partial completion may produce a partial or unfinished scene.
4. A skipped or missed task does not get narrated as completed.
5. Rescheduled tasks remain pending until their new schedule.
6. Rest and user-declared breaks are valid states, not failures.
7. AI cannot create real-world obligations without user approval.
8. Story generation cannot award XP or modify real-life records.

## 5. Daily scenarios and missed actions

| Real-life state | Story response |
|---|---|
| All planned tasks completed | Character finishes responsibilities and may enter a celebration or free-time scene |
| Some tasks completed | Only corresponding actions occur; other threads remain unresolved |
| No planned task completed | Story reflects an ordinary difficult or quiet day without blame |
| Task skipped | Corresponding character action is skipped |
| Task rescheduled | Story action is postponed |
| User-selected rest day | Character rests or pursues optional leisure |
| User does not open OYL | Simulation pauses; no hidden story time passes |
| User returns after inactivity | Resume from the last saved story state without catch-up |
| Repeated difficulty | Mentor may offer support or a smaller next step, without pressure |

Do not lock all story enjoyment behind task completion. A user should still be able to read, explore, or interact with characters on a difficult day. Completing planned tasks may unlock a special celebration or additional scene, but must not be the only way to enjoy the world.

## 6. Narrative consequences and fairness

Missed actions can change the fictional narrative in proportionate ways:

- An academy character may arrive less prepared for a lesson.
- A trade opportunity may remain pending or be offered to another fictional character.
- Training may remain incomplete.
- A rival may make progress in a fictional competition.
- A mentor may ask what made the task difficult and offer support.

Non-negotiable protections:

- Never deduct earned XP for a missed task.
- Never erase real-life progress or historical records.
- Never humiliate the user or characterize them as lazy, weak, or worthless.
- Never create forced catch-up missions.
- Never cause permanent relationship destruction, character death, or irreversible story failure because of inactivity.
- Always preserve a reasonable path forward.
- Consequences are fictional and proportionate; they do not imply real-world harm.

## 7. Story time, deadlines, and character age

Keep three clocks distinct:

**Real-life calendar:** Used for actual user deadlines and scheduled habits. It continues even when OYL is closed.

**Story clock:** Advances only during active story participation or explicitly enabled simulation sessions. It pauses when the user is away. Fictional deadlines do not expire while paused.

**Character age and life stage:** Change gradually at meaningful story milestones, not after every task or every calendar day. Character age does not need to equal the user's real age. Starting age and life stage should fit the chosen story context and user preference.

Deadline rules:

- Real-life deadlines are user-owned and use real calendar time.
- Fictional deadlines use story time and pause when simulation pauses.
- AI-generated fictional deadlines must be visible, understandable, and adjustable.
- Missing a fictional deadline may change an opportunity or chapter, but cannot create an irreversible dead end.
- AI must never silently turn a fictional deadline into a real-life obligation.

## 8. Story arcs and continuity

Stories use structured arcs with a beginning, development, turning point, and resolution. Avoid endless disconnected AI-generated scenes.

Each arc should have:
- A clear narrative purpose.
- A connection to the user's selected goals or interests.
- A manageable set of story events.
- Meaningful character and relationship development.
- Multiple reasonable outcomes based on actions.
- A satisfying continuation even after setbacks.

Save important events, character facts, unresolved threads, relationships, and user corrections in structured story state. Generate prose from that state and validate it before saving. Never rely on a long unstructured chat transcript as the only source of continuity.

## 9. Character interaction and relationships

The story can introduce mentors, friends, rivals, family members, guild members, teachers, companions, and other characters as appropriate to the user's unique world.

- The story may present chapters automatically in reader mode.
- Users can freely choose to interact with characters using natural language when they want.
- Character interaction is optional; no dialogue tree or decision is mandatory to continue.
- Characters have stable names, personalities, roles, knowledge boundaries, and relationship history.
- User interactions can influence fictional relationships and future dialogue.
- AI must distinguish established story facts from generated possibilities.
- No character should claim to know private real-life information that the user has not permitted OYL to share.

## 10. In-world AI mentor

The AI mentor is a character inside the fantasy world as well as a development guide.

Examples:
- Student path: professor, scholar, or academy mentor.
- Business-oriented path: experienced merchant, guild master, or trade advisor.
- Creator path: master artisan, inventor, or researcher.
- Fitness/adventure path: trainer, explorer, or experienced adventurer.

The mentor should:
- Recognize verified effort and progress.
- Explain relevant knowledge when it becomes useful.
- Offer practical challenges and simulations.
- Give constructive feedback.
- Ask supportive questions when the user is struggling.
- Respect the user's selected difficulty and available time.
- Avoid pretending to be a real-world professional adviser or guaranteeing outcomes.

The mentor is not a controlling authority. Users can change, mute, or disable the mentor.

## 11. Adaptive knowledge and capability development

OYL does not aim to become a conventional course platform and does not require users to complete video courses or lengthy lessons.

Use a hybrid knowledge system:

1. **Goal-based discovery:** identify capabilities relevant to the user's chosen goals.
2. **User preference:** let users choose, prioritize, or reject areas of development.
3. **Evidence-based adaptation:** identify possible knowledge gaps from user-approved answers, simulations, reflections, and practical work.

Development loop:

**Relevant knowledge → simulated practice → real-world application → feedback → gradual improvement.**

Knowledge should be concise and contextual: explain a concept when the user needs it, provide examples, offer deeper explanation on demand, and connect it to a practical situation. Users may use external learning resources if they choose, but courses are not a prerequisite for using OYL.

### Example: business capability development

If a user chooses a business-related goal, OYL may help develop relevant foundations such as:

- Understanding customer problems and needs.
- Clear communication and listening.
- Sales conversations and explaining value.
- Problem-solving and critical thinking.
- Negotiation and conflict resolution.
- Decision-making and strategic thinking.
- Basic financial literacy: revenue, costs, profit, cash flow, and risk.
- Planning, prioritization, and responsible leadership.

OYL should not automatically tell the user to start a business, spend money, buy inventory, register a company, or invest. It can use fictional simulations and small, safe, user-approved real-world exercises to build understanding.

The same adaptive approach applies to academic, creative, social, physical, and other user-selected goals.

## 12. Skill evidence: effort is not the same as ability

Use a hybrid measurement model:

- **XP / experience:** represents eligible effort, practice, and participation.
- **Competency:** represents demonstrated ability in a defined skill.
- **AI assessment:** interprets evidence from simulations, answers, practical work, and user reflection.
- **User control:** users can review, challenge, correct, or hide assessments.

Illustrative competency stages:

1. Beginner — understands basic concepts.
2. Developing — can apply concepts with guidance.
3. Capable — handles common situations independently.
4. Advanced — handles complex situations effectively.
5. Expert — demonstrates deep, consistent capability across varied situations.

These are descriptive product indicators, not accredited qualifications or scientifically validated judgments of a person's worth. AI confidence must be explicit; insufficient evidence should produce "not enough evidence", not an invented rating. Reading an explanation alone must not automatically mark a user as competent.

## 13. User control, privacy, and safety

- AI story and knowledge features are optional.
- Obtain clear consent for any personal data sent to an external AI service.
- Share only the minimum context needed for the current task.
- Keep story state and personal development records private by default.
- Allow users to inspect, edit, pause, export, and delete their story data.
- Do not use story interactions to infer sensitive personal traits.
- Never present fictional status as real qualifications, financial status, or social standing.
- Do not give high-stakes medical, legal, or financial instructions as fictional mentor commands.
- Provide non-AI fallbacks for core tracking and saved story access.

## 14. Technical architecture boundaries

Keep deterministic product logic separate from generated prose.

**Rules and event engine**
- Maps approved real-life events to story event types.
- Enforces time, deadline, and consequence rules.
- Prevents story generation from changing XP or real-life records.

**Structured story state**
- Character identity and life stage.
- World locations and canon.
- Active story arcs and unresolved threads.
- Character relationships.
- Story clock and pause state.
- Event history and user corrections.

**Narrative engine**
- Generates chapters, scenes, and dialogue from approved state.
- Supports user-initiated character interaction.
- Validates generated content against canon and event history.

**Knowledge and simulation engine**
- Maps goals to relevant capability areas.
- Creates contextual explanations and practice scenarios.
- Stores attempts and evidence separately from XP.
- Produces transparent, revisable competency assessments.

**Local-first persistence**
- Save important story state and progress safely.
- Support offline reading and deterministic progress.
- Queue optional AI work until connectivity returns; never pretend an unavailable generation succeeded.

## 15. Suggested implementation order

1. Finalize and test core real-life event records and data safety.
2. Define stable story state and event schemas.
3. Implement deterministic task-to-story mapping with a small set of templates.
4. Add saved story arcs and pause/resume behavior.
5. Add structured character and relationship memory.
6. Add optional AI chapter generation with validation and non-AI fallback.
7. Add user-initiated character conversations.
8. Add goal-based knowledge discovery and short contextual explanations.
9. Add simulations, practical actions, feedback, and evidence-based competency assessment.
10. Expand life paths and narrative complexity only after reliability is proven.

Do not build the entire simulation in one release. Deliver one complete, testable slice at a time.


## 16. Persistent World Memory & Life History (mandatory)

OYL must preserve the user's meaningful real-life achievement history and the fantasy world's complete evolving continuity in structured, versioned records. AI chat context is temporary and must never be the source of truth. The canonical memory architecture, event provenance, context retrieval, validation pipeline, storage model, backup requirements, and continuity tests are defined in [Persistent Memory Architecture](./PERSISTENT-MEMORY-ARCHITECTURE.md).

**Core rule: AI may generate the story, but OYL owns and preserves its history.** Important events and state changes must be saved before later AI responses can rely on them. Character identities, relationships, shared experiences, user corrections, world canon, chapters, and unresolved threads must survive app restarts and long breaks. AI summaries are rebuildable caches, not replacements for source records.
