---
name: concept-design
description: A skill for articulating game concept design in clear language. It transforms vague ideas into forms that can be designed and built. Use this when: (1) someone says "I want to think about a game concept," (2) "I want to make a new game," or (3) "I want to organize my ideas." It generates design language centered on decisions, actions, and player experience.
---

# Concept Design

A workflow that converts a game's "initial idea" into "designable language."

## Workflow Overview

Execute the five steps in order, then output a final Markdown document.

```
Step 1: One-Sentence Concept -> Converge into a single sentence that includes decisions and actions
Step 2: Target Experience Constraints -> Define what you will NOT do
Step 3: Reference Game Decomposition -> Select and discard at the element level
Step 4: Experience Intensity Curve -> Design the weight of decisions
Step 5: Concept Validation -> Self-check with YES/NO
```

See [references/framework.md](references/framework.md) for the details of each step.

## Step 1: One-Sentence Concept

Required format:
```
[Who][does what][repeating what kinds of decisions][to become what kind of emotional experience]
```

Good example:
- "A game where the player chooses actions from limited cards and survives through a series of short decisions."

Bad examples (prohibited):
- "An atmosphere-focused roguelike" (only abstract words)
- "A highly strategic battle" (no decision/action included)

## Step 2: Target Experience Constraints

Required items:
- **Playtime**: One run: X min / Session: X min
- **Complexity**: Understandable on first play? / Tutorial required?
- **Input density**: Busy or calm-and-think
- **What you will NOT do**: Write it explicitly

## Step 3: Reference Game Decomposition

| Perspective | Adopt | Discard |
|------|-----------|--------|
| Decision frequency | | |
| Randomness | | |
| Persistent progression | | |
| Resource management | | |

Extract the "design intent," not surface-level imitation.

## Step 4: Experience Intensity Curve

Design only with the weight of decisions (no presentation/story needed):
```
Beginning: Understanding phase (no hesitation)
Midgame: Decisions become more difficult
Endgame: Choices that demand commitment
```

## Step 5: Concept Validation

Answer with YES/NO:
- [ ] Can you explain one run in 30 seconds?
- [ ] Can you explain the fun in terms of "decisions," not "controls"?
- [ ] Is there a reason players will want to try again even after failing?

If there are many NOs -> redo from Step 1.

## Output

After completing all steps, generate a Markdown document using the template at [assets/concept-template.md](assets/concept-template.md).
