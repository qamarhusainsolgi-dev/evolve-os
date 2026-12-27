# OYL — Persistent World Memory & Life History Architecture

**Status:** Mandatory product and architecture requirement; implementation follows the data-safety foundation.  
**Related:** [PRD](./PRD.md) · [Living World Simulation](./LIVING-WORLD-SIMULATION.md) · [Roadmap](./ROADMAP.md) · [MVP](./MVP.md)

## 1. Purpose

OYL must preserve the user's meaningful real-life history and the complete evolving history of their personal fantasy world. AI context windows and chat transcripts are temporary; OYL's saved records are the source of truth.

**Core principle: AI may generate the story, but OYL owns and preserves its history.**

A returning user must be able to continue after app restarts, long breaks, AI provider changes, or loss of a previous conversation without losing established story facts.

## 2. Sources of truth

Keep these records distinct and linked by stable IDs:

1. **Real-life records:** user-approved goals, habits, tasks, milestones, achievements, completion events, skill evidence, and user decisions.
2. **World canon:** stable world rules, locations, organizations, timeline conventions, and established fictional facts.
3. **Story event ledger:** append-only record of important events, their causes, affected entities, timestamps, and resulting changes.
4. **Current world state:** the latest canonical state of the protagonist, characters, relationships, arcs, locations, active events, and story clock.
5. **Conversation memory:** selected important interactions and commitments, not an unfiltered transcript of every message.
6. **AI context summary:** a rebuildable compact summary derived from canonical records. It is a cache, never the authoritative history.

Real-life completion records remain authoritative for whether a task happened. Fictional narration cannot create, edit, or falsely complete real-life records.

## 3. Required memory domains

### Real-life journey
- Goals and goal changes, with history.
- Achievements, milestones, and verified completion events.
- User-selected priorities and preferences.
- Skill practice, simulation attempts, evidence, and revisable assessments.
- Important user decisions and corrections.
- Optional reflections only when the user chooses to save them.

### Story and world
- World identity, lore, rules, places, groups, and timeline.
- Story arcs, chapters, scenes, and their canonical outcomes.
- Event causes and effects.
- Active, resolved, postponed, and abandoned story threads.
- Story clock, pause state, and fictional deadlines.
- User-approved changes to story canon.

### Characters and relationships
- Stable character ID, name, role, background, personality, goals, knowledge boundaries, and current status.
- First appearance and important shared events.
- Relationship state, why it changed, and links to the events that caused the change.
- Important conversations, promises, disagreements, and unresolved topics.
- Character development over time.
- Protagonist history and identity changes.

Do not store every generated line as a permanent fact. Preserve significant interactions and canon-changing information with provenance.

## 4. Event-first continuity

Important changes must be written as structured events before they are treated as established canon. Each event should contain, as appropriate:

- Stable event ID and schema version.
- Event type and occurrence time in real life and/or story time.
- Source: verified user action, explicit user statement, user-approved choice, deterministic system rule, or AI-proposed draft.
- Related real-life record IDs and affected story entity IDs.
- Previous state reference and resulting state change.
- Confirmation status and provenance.
- Reversal or correction link where applicable.

AI-generated possibilities remain proposals until validated. User corrections take precedence over generated assumptions. Never silently rewrite historical events; append a correction or superseding event while preserving the audit trail.

## 5. Context assembly for AI

Before generating a chapter, scene, or character response, assemble a bounded context packet from:

1. Current user-approved goal and relevant real-life state.
2. Current world state and applicable world rules.
3. Relevant protagonist and character profiles.
4. Relationship state for characters in the scene.
5. Recent and semantically relevant canonical events.
6. Active story arc, unresolved threads, and story-clock state.
7. Relevant user preferences, corrections, and interaction memories.
8. A concise summary with references back to source records.

Retrieve by entity, event type, time, arc, and relevance. Do not send the entire history on every request. Respect the user's AI data-sharing consent and send only the minimum context needed.

## 6. Generation and validation pipeline

1. Read the current canonical state and relevant history.
2. Build a context packet with source references.
3. Ask the narrative model for a proposed scene, dialogue, or state-change proposal.
4. Validate names, identities, relationships, timeline, world rules, task completion, and user permissions against canonical state.
5. Reject or repair contradictions and unsupported claims.
6. Commit approved state changes and event records atomically.
7. Save the generated chapter or interaction with references to the events and state version it used.
8. Rebuild or refresh the derived AI summary.

If AI generation fails, times out, or returns invalid content, preserve the previous state and offer saved story access or a deterministic fallback. Never claim a scene or state change was saved when the write failed.

## 7. Storage and file model

For the current local-first PWA, use IndexedDB as the operational source of truth. Do not create one giant JSON file that must be rewritten after every action.

Use versioned logical stores/collections such as:
- `user_profile`
- `life_records`
- `achievement_events`
- `skill_evidence`
- `world_canon`
- `story_events`
- `story_arcs`
- `story_chapters`
- `characters`
- `relationships`
- `conversation_memories`
- `world_state`
- `ai_context_summaries`
- `backup_metadata`

Exact store names, indexes, fields, and transaction boundaries must be designed after inspecting the existing IndexedDB implementation. Use stable IDs, schema versions, validation, and migrations. Keep existing user data and storage keys compatible.

Provide a human-readable, versioned master export (for example, an OYL backup package containing structured JSON files) that includes all user-owned life and story records. The export is a portable backup, not the live database itself. Support validation, restore preview, and safe recovery before replacing current data.

## 8. Memory integrity and user controls

- Important history must not be silently overwritten by an AI summary.
- Keep event history append-only; corrections are additional linked records.
- Use atomic transactions for related state and event writes.
- Validate imported records and schema versions before any write.
- Support backup, restore, and recovery.
- Let users inspect, correct, export, and delete their records.
- Provide controls to delete selected story data or reset the fictional world without deleting real-life achievement history.
- Clearly distinguish confirmed facts, user-provided facts, deterministic outcomes, and AI suggestions.
- Minimize sensitive data; optional journal and mood records are excluded from AI context unless the user explicitly permits their use.
- Local-only use must remain possible; AI is optional.

## 9. MVP and release requirements

The first core MVP must keep real-life achievement history durable and exportable. Before any AI-generated living story or persistent character conversation is released, the structured world-state, event ledger, character/relationship records, context retrieval, validation, and backup/restore requirements in this document must be implemented and tested.

Minimum continuity test:
1. Create a protagonist and several characters.
2. Complete real-life actions that trigger story events.
3. Complete multiple chapters and change a relationship.
4. Close and reopen the app, then simulate a long break.
5. Start a new character conversation.
6. Verify that the character recalls relevant shared events, the relationship is consistent, the timeline remains coherent, and the story continues from saved state.
7. Export and restore the record, then repeat the continuity check.

Also test AI failure, malformed output, conflicting memory, user correction, storage failure, migration, and restore failure. No AI memory feature is complete until these tests pass.

## 10. Explicit non-goals

- Do not rely on the model provider's chat history as OYL memory.
- Do not send the full personal history to AI on every request.
- Do not treat every generated sentence as canonical world history.
- Do not let AI directly mutate real-life achievements, XP, goals, or habits.
- Do not require cloud accounts for local memory.
- Do not promise perfect recall; retrieval is bounded, so critical facts must be structured, searchable, and testable.
