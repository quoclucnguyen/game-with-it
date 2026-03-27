# Concept Design Framework Details

This document describes the details of a five-step framework for articulating a game concept in words.

---

## Step 1: One-Sentence Concept

### Purpose

This is not about "thinking up a world setting." It is about **putting into words an experience that includes decisions, choices, and failure**.

This is the process of deciding "what kind of play," "at what intensity," and "for what kind of audience."

### Required Format

```
[Who] [does what] [repeats what kinds of decisions] [to become what kind of emotional experience]
```

### Good Examples

- "A game where the player chooses actions from limited cards and survives through a series of short decisions."
- "A tense game where an explorer judges whether to advance or retreat in an unknown dungeon, and loses everything if they get too greedy."

### Bad Examples (Prohibited)

- "An atmosphere-focused roguelike" -> only abstract words
- "A highly strategic battle" -> no decisions/actions included
- "Explore a beautiful world" -> the experience is vague

### Rules

- Sentences made only of abstract terms are prohibited.
- Sentences without decisions/actions are not acceptable.
- If it cannot fit in one sentence, that is evidence it has not converged yet.

---

## Step 2: Target Experience Constraints

### Why This Is Necessary

If you try to include everything, the **design collapses**. Defining "what we will not do" makes the design feasible.

### Required Items

#### Playtime

| Item | Fill In |
|------|--------|
| One run | X min |
| Session | X min |

#### Complexity Level

- Can it be understood on first play?
- Is a tutorial required?
- How many minutes does rule explanation take?

#### Input Density

- Busy (real-time, APM-focused)
- Calm and thoughtful (turn-based, strategy-focused)
- Somewhere in between

### What You Will NOT Do List (Examples)

- No one-path linear story
- No real-time controls
- No PvP elements
- No monetization elements
- No voice/full voice acting

---

## Step 3: Reference Game Decomposition

### Wrong Approach

"Like Slay the Spire" or "like Genshin"

-> This leads to imitation. The design intent is unclear.

### Correct Approach

Break down reference games **by design elements**, and clearly define what to adopt and what to discard.

### Decomposition Table

| Perspective | Adopt | Discard | Reason |
|------|-----------|--------|------|
| Decision frequency | | | |
| Randomness | | | |
| Persistent progression | | | |
| Resource management | | | |
| Failure penalty | | | |
| Player skill dependency | | | |
| Information visibility | | | |

### Perspective Notes

- **Decision frequency**: How many decisions are made per minute
- **Randomness**: Low = chess, medium = poker, high = slots
- **Persistent progression**: What remains between runs
- **Resource management**: HP/MP/gold/time, etc.
- **Failure penalty**: The severity of loss
- **Player skill dependency**: Room for mastery/improvement
- **Information visibility**: Visible information vs hidden information

---

## Step 4: Experience Intensity Curve

### Purpose

Avoid creating a "valley of boredom." Design how the weight of decisions changes from start to finish.

### How to Write It

```
Start: Understanding phase (no hesitation, safe options exist)
Early game: More options appear (decisions gradually become complex)
Midgame: Decisions become difficult (trade-offs emerge)
Endgame: Choices that demand commitment (risk of failure increases)
Climax: A decision that stakes everything
```

### Notes

- At this stage, presentation/story is unnecessary.
- Think only about the **weight of decisions**.
- Think in terms of "what decision to force after how many minutes."

### Concrete Example

```
00:00-02:00 Tutorial-like decisions (failure is not punishing)
02:00-10:00 Balancing resource gain and spending
10:00-15:00 Choosing among multiple options
15:00-20:00 A major decision that wagers what has been accumulated
20:00-25:00 Final showdown (single decisive outcome)
```

---

## Step 5: Concept Validation Questions

### Purpose

Do not lie to yourself. Do not stop at "it kind of seems fun."

### Validation Question List

Answer the following with **YES/NO**:

1. **Explainability**: Can you explain one run in 30 seconds?
2. **Decision-centric**: Can you explain the fun through "decisions" rather than "controls"?
3. **Replayability**: Is there a reason to try again even after failure?
4. **Differentiation**: Can you state in one sentence what differs from existing games?
5. **Feasibility**: Can this be built with current technology/resources?

### Evaluation

- **All YES**: Proceed to Step 2 (technical design)
- **Even one NO**: Redo from Step 1

### What to Do If NO

| Question | Cause of NO | Countermeasure |
|------|---------|--------|
| Explainability | Concept is too complex | Remove elements |
| Decision-centric | Too action-oriented | Increase decision points |
| Replayability | Failure is too punishing / no learning | Adjust penalties/rewards |
| Differentiation | Copy of existing games | Redo Step 3 |
| Feasibility | Scope is too large | Define MVP |
