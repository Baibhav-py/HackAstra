# HACKASTRA: VibeCoding Hackathon — Judging Rubric & Evaluation System

**Status:** PROPOSED framework. Nothing in this document is an approved event policy. Every rule, threshold, workflow, formula, and policy below is configurable and requires organizer approval before use.

**Scope:** This document describes a judging and evaluation framework only. It does not include code, database tables, migrations, API contracts, or implementation details.

---

## 1. Purpose

This framework defines a fair, transparent, and structured way to evaluate student projects submitted to HACKASTRA: VibeCoding Hackathon. It is designed for school-level projects, including projects built with AI-assisted coding and VibeCoding tools, and assumes independent judging with auditable scores.

---

## 2. Event Context (as stated in the judging prompt)

- Intended participants: school students in Classes 9–12, approximately ages 14–18.
- Participation: individual or teams of 2–4 members.
- Projects may be developed using AI-assisted coding and VibeCoding tools.

> Note: The public HACKASTRA site currently states eligibility as Classes 6–12, ages 12–18. The judging prompt states Classes 9–12, ages 14–18. This discrepancy is unresolved and must be reconciled before the rubric is approved (see Section 13).

---

## 3. Formal Judging Rubric — 100 Points

### 3.1 Criteria and maximum points

| Criterion | Maximum points |
|---|---:|
| Innovation & Originality | 20 |
| Problem Identification & Relevance | 15 |
| Technical Implementation | 20 |
| Functionality & Working Prototype | 20 |
| User Experience & Design | 10 |
| Presentation & Demonstration | 10 |
| Practical Impact & Potential | 5 |
| **TOTAL** | **100** |

### 3.2 Criterion guidance

**Innovation & Originality — 20**
- Originality of the concept.
- Creative problem-solving.
- Uniqueness of the proposed solution.

**Problem Identification & Relevance — 15**
- Clarity of the problem.
- Relevance to real-world needs.
- Suitability of the solution.

**Technical Implementation — 20**
- Appropriate use of technology.
- Quality of implementation.
- Understanding of the technologies used.
- Effective AI-assisted development.

**Functionality & Working Prototype — 20**
- Whether the project works.
- Completeness of important features.
- Reliability during demonstration.
- Whether the prototype matches the stated problem.

**User Experience & Design — 10**
- Usability.
- Navigation.
- Accessibility.
- Visual consistency.

**Presentation & Demonstration — 10**
- Clarity of explanation.
- Quality of demonstration.
- Ability to explain design and implementation decisions.

**Practical Impact & Potential — 5**
- Potential usefulness.
- Practical feasibility.
- Scope for future development.

---

## 4. Detailed Scoring Guidance

The following bands are PROPOSED guidance for judges. Organizers may adjust band boundaries and descriptors.

### 4.1 Innovation & Originality (0–20)

| Score band | Description |
|---|---|
| 17–20 | Highly original concept; creative and distinctive approach. |
| 13–16 | Clear originality with some familiar elements. |
| 9–12 | Moderate originality; mostly conventional approach. |
| 5–8 | Limited originality; heavily derivative. |
| 0–4 | No meaningful originality or creative problem-solving. |

### 4.2 Problem Identification & Relevance (0–15)

| Score band | Description |
|---|---|
| 13–15 | Problem is clearly defined and strongly relevant to real needs. |
| 10–12 | Problem is clear and reasonably relevant. |
| 7–9 | Problem is somewhat unclear or loosely relevant. |
| 4–6 | Problem is vague or weakly connected to real needs. |
| 0–3 | Problem is unclear or not meaningfully addressed. |

### 4.3 Technical Implementation (0–20)

| Score band | Description |
|---|---|
| 17–20 | Strong technical choices, solid implementation, clear understanding; AI tools used effectively. |
| 13–16 | Good implementation with minor gaps; reasonable technology understanding. |
| 9–12 | Basic implementation; some technical weaknesses. |
| 5–8 | Limited implementation quality or understanding. |
| 0–4 | Poor or non-functional technical execution. |

### 4.4 Functionality & Working Prototype (0–20)

| Score band | Description |
|---|---|
| 17–20 | Core features work reliably and match the stated problem. |
| 13–16 | Most important features work with minor issues. |
| 9–12 | Partial functionality; notable gaps or instability. |
| 5–8 | Limited working functionality. |
| 0–4 | Prototype does not meaningfully work. |

### 4.5 User Experience & Design (0–10)

| Score band | Description |
|---|---|
| 9–10 | Clear, usable, accessible, and visually consistent. |
| 7–8 | Good usability with minor design inconsistencies. |
| 5–6 | Usable but with notable UX or accessibility gaps. |
| 3–4 | Difficult to use or inconsistent design. |
| 0–2 | Poor or unusable interface. |

### 4.6 Presentation & Demonstration (0–10)

| Score band | Description |
|---|---|
| 9–10 | Clear, confident explanation and strong demonstration. |
| 7–8 | Good explanation with minor clarity gaps. |
| 5–6 | Adequate explanation; demonstration partially unclear. |
| 3–4 | Weak explanation or demonstration. |
| 0–2 | Unclear or ineffective presentation. |

### 4.7 Practical Impact & Potential (0–5)

| Score band | Description |
|---|---|
| 5 | Strong practical value and realistic future potential. |
| 3–4 | Moderate practical value or future potential. |
| 1–2 | Limited practical value. |
| 0 | No meaningful practical impact or potential. |

---

## 5. Scoring Rules

The following rules are PROPOSED and configurable.

1. Each judge scores independently.
2. Each criterion has a defined maximum score (see Section 3.1).
3. Total score per judge is automatically calculated as the sum of all criterion scores, out of 100.
4. No criterion score may exceed its defined maximum. Any attempt to submit an over-limit value must be rejected.
5. All mandatory criterion scores must be submitted before an evaluation can be finalized.
6. Written comments and feedback are allowed and encouraged for each criterion and/or overall.
7. Submitted scores must be preserved.
8. Any correction after submission must be recorded in an audit trail.
9. Submitted evaluations must not be silently overwritten. Corrections require an authorized correction process that records who changed what, when, and why.

---

## 6. Judge Evaluation Workflow

PROPOSED workflow:

1. Judge logs in securely.
2. Judge views only their assigned projects.
3. Judge opens a project submission.
4. Judge reviews its description and demonstration.
5. Judge enters criterion-wise scores.
6. Judge adds comments.
7. Judge reviews the final calculated score.
8. Judge submits the evaluation.
9. The system locks the submitted evaluation unless an authorized correction process is used.

---

## 7. Score Calculation Specification

### 7.1 Per-judge total

```
JudgeTotal = Innovation + ProblemRelevance + TechnicalImplementation
            + Functionality + UXDesign + Presentation + PracticalImpact
```

- Range: 0–100.
- Must equal the sum of the seven criterion scores.
- Must be recalculated whenever any criterion score changes before submission.

### 7.2 Validation rules

- Each criterion score must be a number.
- Each criterion score must be greater than or equal to 0.
- Each criterion score must be less than or equal to its maximum.
- All seven mandatory criterion scores must be present before submission.
- Optional comments have no numeric constraints.
- Submission is blocked if any validation rule fails.

### 7.3 Aggregate project score across judges

**Recommended method (PROPOSED):** arithmetic mean of per-judge totals for all complete evaluations assigned to the project.

```
AggregateScore = sum(JudgeTotal_i for complete evaluations) / NumberOfCompleteEvaluations
```

**Rationale for recommending the mean:**
- Simple and transparent for participants and judges.
- Treats every judge equally.
- Easy to audit and reproduce.
- Works well when the number of judges per project is small and consistent.

**Configurable alternative:** median of per-judge totals, recommended as an option if organizers are concerned about outlier scores. Median is more robust to a single extreme score but less intuitive to explain.

The final choice between mean, median, or another method remains an unresolved organizer decision (Section 13).

### 7.4 Incomplete evaluations

- A project evaluation is complete only when all assigned judges have submitted.
- Projects with incomplete evaluations must not receive a final aggregate score or ranking.
- Incomplete status must be visible to authorized administrators.
- Organizers may configure a deadline after which incomplete evaluations are handled by policy (for example, aggregate over submitted judges only or exclude the project). This policy is unresolved.

### 7.5 Disqualified projects

- Disqualified projects must be excluded from ranking and leaderboard.
- Their submitted scores may be retained for audit purposes.
- Disqualification conditions are unresolved (Section 13).

---

## 8. Ranking and Leaderboard

### 8.1 Ranking calculation (PROPOSED)

1. Calculate per-judge totals.
2. Calculate aggregate project score for projects with complete evaluations.
3. Sort projects by aggregate score in descending order.
4. Apply tie-breaking hierarchy (Section 9) for equal aggregate scores.
5. Exclude disqualified projects from the ranked list.

### 8.2 Leaderboard visibility (configurable)

- Hidden during judging.
- Visible to authorized administrators during and after judging.
- Public after official result publication, if approved.

The public leaderboard policy is unresolved (Section 13).

---

## 9. Tie-Breaking Rules

**PROPOSED hierarchy (requires organizer approval):**

1. Higher Functionality & Working Prototype score.
2. Higher Technical Implementation score.
3. Higher Innovation & Originality score.
4. Final decision by an authorized judging panel.

This hierarchy is proposed, not approved. Organizers may reorder, replace, or remove levels.

---

## 10. Fairness and Integrity Policy

PROPOSED safeguards:

1. Independent scoring by each judge.
2. Conflict-of-interest declarations before judging begins.
3. No editing of scores after submission without an audit record.
4. Equal evaluation criteria for solo and team participants.
5. No favoritism based on school, popularity, or presentation style.
6. Evaluate actual work rather than only polished presentation.
7. Do not penalize students merely for using AI-assisted coding tools.
8. Judges should assess whether participants understand and can explain their projects.

---

## 11. Judge Dashboard Requirements

PROPOSED dashboard capabilities:

- List of assigned projects.
- Project details (description, demo link, submission metadata).
- Evaluation status per project (not started, in progress, submitted).
- Criterion-wise scoring form with per-criterion maximums.
- Live total score calculation.
- Written feedback/comments area.
- Submission confirmation step.
- Lock state after submission.
- Access restricted to assigned projects only.

---

## 12. Admin Judging Dashboard Requirements

PROPOSED dashboard capabilities:

- Manage judges (create, update, deactivate).
- Assign projects to judges.
- View evaluation completion status.
- Monitor submitted scores.
- Identify incomplete evaluations.
- Review score discrepancies across judges.
- Manage authorized corrections with audit trail.
- Calculate rankings.
- Publish results.
- Export evaluation reports.

Administrative access must follow role-based authorization.

---

## 13. Unresolved Decision Register

The following decisions are intentionally NOT finalized. Each is marked PROPOSED or UNRESOLVED.

| ID | Decision | Status |
|---|---|---|
| D-01 | Number of judges per project | UNRESOLVED |
| D-02 | Number of competition tracks | UNRESOLVED |
| D-03 | Evaluation duration | UNRESOLVED |
| D-04 | Presentation time limits | UNRESOLVED |
| D-05 | Judge questioning rules | UNRESOLVED |
| D-06 | Final aggregation formula (mean vs. median vs. other) | UNRESOLVED (mean recommended) |
| D-07 | Tie-breaking policy and hierarchy | PROPOSED |
| D-08 | Disqualification conditions | UNRESOLVED |
| D-09 | Public leaderboard policy | UNRESOLVED |
| D-10 | Whether separate categories or awards exist | UNRESOLVED |
| D-11 | Handling of incomplete evaluations after deadline | UNRESOLVED |
| D-12 | Eligibility scope: site says Classes 6–12 / ages 12–18; judging prompt says Classes 9–12 / ages 14–18 | UNRESOLVED |
| D-13 | Score correction authorization levels | UNRESOLVED |
| D-14 | Band boundaries and scoring guidance wording | PROPOSED |

---

## 14. Test Cases for Score Calculations and Evaluation Integrity

The following test cases are PROPOSED acceptance criteria. They describe expected behavior, not implementation.

### 14.1 Criterion validation

- **TC-01:** Submitting a criterion score greater than its maximum is rejected.
- **TC-02:** Submitting a negative criterion score is rejected.
- **TC-03:** Submitting a non-numeric criterion score is rejected.
- **TC-04:** Submitting an evaluation with a missing mandatory criterion is rejected.
- **TC-05:** Submitting all seven criteria within valid ranges succeeds.

### 14.2 Per-judge total

- **TC-06:** Total equals the sum of the seven criterion scores.
- **TC-07:** Total is always between 0 and 100 inclusive for valid inputs.
- **TC-08:** Changing one criterion score recalculates the total before submission.

### 14.3 Submission and locking

- **TC-09:** A submitted evaluation becomes locked.
- **TC-10:** A locked evaluation cannot be overwritten without an authorized correction process.
- **TC-11:** Any authorized correction creates an audit record containing prior value, new value, actor, timestamp, and reason.
- **TC-12:** Comments are preserved with the evaluation.

### 14.4 Aggregation

- **TC-13:** Aggregate score equals the mean of per-judge totals for complete evaluations.
- **TC-14:** A project with incomplete evaluations has no final aggregate score.
- **TC-15:** A disqualified project is excluded from ranking but retains scores for audit.

### 14.5 Tie-breaking

- **TC-16:** Two projects with equal aggregate scores are ordered by Functionality & Working Prototype score.
- **TC-17:** If still tied, Technical Implementation score breaks the tie.
- **TC-18:** If still tied, Innovation & Originality score breaks the tie.
- **TC-19:** If still tied, the case is escalated to an authorized judging panel.

### 14.6 Access control

- **TC-20:** A judge can only view and score assigned projects.
- **TC-21:** Admin-only actions require authorized roles.
- **TC-22:** Leaderboard visibility follows configured state.

---

## 15. Configuration Notes

All of the following should remain configurable without code changes where possible:

- Criterion maximums and weights.
- Scoring bands and descriptors.
- Aggregation method (mean/median/other).
- Tie-breaking hierarchy.
- Leaderboard visibility state.
- Judge assignment and project eligibility.
- Correction authorization levels.
- Disqualification policy.
- Presentation and evaluation time limits.

---

*This document is a proposed framework. It is not an approved event policy. No code, database tables, or migrations are included.*
