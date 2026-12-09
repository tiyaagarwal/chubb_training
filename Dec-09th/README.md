# Day 3: SDLC, Agile and Scrum
*Chubb .NET Training • 09 December 2026*

## 1. What is SDLC?
**SDLC (Software Development Life Cycle)** is the step-by-step process a team follows to plan, build, test, deliver and maintain software. It aims for good quality, on time and within budget.

![SDLC cycle](images/sdlc.png)

| Phase | What happens | Output |
|---|---|---|
| Planning | Decide goal, cost, time and people | Project plan |
| Requirement Analysis | Collect and understand what the user needs | Requirement document (SRS) |
| Design | Decide architecture, database and screens | Design documents |
| Development | Developers write the code | Working code |
| Testing | Find and fix defects | Test reports, stable build |
| Deployment | Release to real users | Live application |
| Maintenance | Fix issues and add improvements | Updates and patches |

**Common SDLC models:** Waterfall, V-Model, Iterative, Spiral and Agile.

**Example (insurance app):** plan an online claims feature, note that customers must upload photos, design the claim table and screen, code it in .NET, test it, release it, then fix issues customers report.

## 2. What is Agile Methodology?
**Agile** is a way of building software in small pieces, in short repeated cycles, getting feedback after each one. Change is expected and welcomed.

![Waterfall vs Agile](images/waterfall_vs_agile.png)

**The four values of the Agile Manifesto (2001):**

- Individuals and interactions over processes and tools
- Working software over comprehensive documentation
- Customer collaboration over contract negotiation
- Responding to change over following a plan

The items on the right still matter; the items on the left matter more.

## 3. What is Scrum?
**Scrum** is the most widely used framework for practising Agile. Work is done in fixed-length cycles called **Sprints**, usually 1 to 4 weeks. Agile is the mindset; Scrum is one way to apply it.

![Scrum framework](images/scrum.png)

| Role | Responsibility |
|---|---|
| Product Owner | Decides what to build and orders the Product Backlog |
| Scrum Master | Helps the team follow Scrum and removes blockers |
| Developers | Build and test a usable Increment every Sprint |

| Artifact | Meaning | Commitment |
|---|---|---|
| Product Backlog | Ordered list of everything wanted | Product Goal |
| Sprint Backlog | Items and plan for this Sprint | Sprint Goal |
| Increment | Finished, usable work | Definition of Done |

## 4. What is the Planning Meeting in Agile?
**Sprint Planning** is the meeting that starts a Sprint. The whole Scrum Team decides what will be delivered and how.

![Sprint Planning](images/sprint_planning.png)

- **Who attends:** Product Owner, Scrum Master and Developers
- **Time limit:** at most 8 hours for a one-month Sprint, usually shorter for shorter Sprints
- **Input:** Product Backlog, past performance and team capacity
- **Output:** Sprint Goal and Sprint Backlog
- **Estimation:** many teams use story points and Planning Poker (a common practice, not a Scrum rule)

## 5. What is the Daily Standup Meeting in Agile?
The **Daily Standup**, called the **Daily Scrum** in Scrum, is a short daily meeting where Developers check progress towards the Sprint Goal and plan the next day of work.

![Daily Standup](images/daily_standup.png)

- **Duration:** 15 minutes, often held standing to keep it short
- **Who:** Developers; others may attend if the team finds it useful
- **Not for:** long problem solving or status reporting to a manager. Discuss details after the meeting.
- The three questions are a popular format, but the Scrum Guide does not require them.

**Example:** "Yesterday I built the claim upload API. Today I will write its tests. I am blocked because I need database access."

## Quick revision

| Term | In one line |
|---|---|
| SDLC | The full process of building software |
| Agile | Build in small cycles and adapt to feedback |
| Scrum | A framework for Agile using Sprints |
| Sprint Planning | Decide why, what and how for the Sprint |
| Daily Standup | 15-minute daily sync towards the Sprint Goal |
