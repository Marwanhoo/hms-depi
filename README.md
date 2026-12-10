# Software Testing & Quality Assurance — Hospital Management System

**Graduation project presentation · DEPI / GIZ5 / SWD6 · Team (A)**

## ▶ View the presentation: [hms-depi.web.app](https://hms-depi.web.app)

[![Cover slide: Software Testing & Quality Assurance](docs/screenshots/01-cover.jpg)](https://hms-depi.web.app)

It opens in any browser on a laptop or tablet — nothing to install.
**Click or tap anywhere** to move forward, press `←` to go back, press `F` for full screen.

---

## The project in one minute

Hospitals run on software. It registers patients, books appointments, admits people to wards and produces the bills. When that software fails, the cost is real: a doctor who cannot write a prescription, a patient booked twice, revenue that never reaches the books.

Team (A) took the role of the quality-assurance team for a **Hospital Management System (HMS)**. Over four sprints the team planned the testing, checked the system by hand, built automated tests that repeat the essential checks in minutes, and reported every problem with evidence. To practise testing a system "behind the screen", the team also tested the data interface of a second system, an online-shop platform called **Automation Exercise**.

This presentation is the final report of that work: what was tested, how, what was found, and what should happen next.

## Results at a glance

| | |
|---:|---|
| **370** | manual test cases written for the hospital system — 95.9% carried out |
| **87** | defects found and reported, including **2 critical** and **27 high** |
| **184** | API test cases on Automation Exercise — 88.6% passed |
| **24 of 24** | automated tests passing, in under four minutes |
| **4** | sprints, from planning to the final report |
| **5** | team members |

## What was found

The most important problems, in plain words:

- **Critical · Doctors** — prescriptions and medical notes could not be used at all.
- **High · Sign-in** — signing in with a Google account failed.
- **High · Appointments** — the same patient could be given conflicting appointments.
- **High · Billing** — revenue was not updated after an invoice was paid.

Billing and Doctors were the areas with the most defects. The full breakdown, by severity and by area, is in the presentation.

## How the testing was done

| Type of testing | What it means | What the team did |
|---|---|---|
| **Manual testing** | A person follows written steps and checks the result, the way a real user would. | 370 test cases across five areas of the hospital system and three kinds of user: admin, doctor and receptionist. |
| **API testing** | Checking the "back door" other programs use to talk to a system, without going through the screens. | 184 test cases on the Automation Exercise platform. |
| **UI automation** | A program clicks through the screens by itself, so the same checks can be repeated at any time. | A reusable test framework with 24 automated tests for the hospital system. |

The work ran in four sprints, each ending with something concrete:

1. **Planning** → test plan and roadmap
2. **Analysis & Design** → test cases and bug reports
3. **Implementation** → API test collection and automation scripts
4. **Execution & Closure** → final test report and deliverables

## Inside the presentation

31 slides, in this order:

1. Project overview and objectives
2. Project video demo
3. Roadmap and sprint planning
4. Testing scope and strategy
5. Tools and testing environment
6. Team members and responsibilities
7. Manual testing
8. API testing
9. UI automation testing
10. Test results and defect analysis
11. Challenges and lessons learned
12. Conclusion and recommendations
13. Q&A

<p>
  <img src="docs/screenshots/06-roadmap.jpg" width="49%" alt="Project roadmap: four sprints on a timeline, with a hand-drawn 'we're here' note">
  <img src="docs/screenshots/11-manual-coverage.jpg" width="49%" alt="Manual test coverage: 370 test cases by functional area">
</p>
<p>
  <img src="docs/screenshots/14-defects.jpg" width="49%" alt="Defect analysis: severity counts, defects by module and key findings">
  <img src="docs/screenshots/22-architecture.jpg" width="49%" alt="Automation framework architecture in five layers">
</p>
<p>
  <img src="docs/screenshots/26-automation-results.jpg" width="49%" alt="Automation execution results: 100% pass rate">
  <img src="docs/screenshots/31-qa.jpg" width="49%" alt="Closing Q&A slide with the team circle">
</p>

## A presentation that moves

The deck is a website that behaves like PowerPoint: one slide at a time, and every slide comes alive as it opens. These are the effects built for it:

| Effect | What you see |
|---|---|
| **Moving glow** | Soft coloured lights drift into place behind every slide. |
| **Living background** | After they arrive, the lights keep breathing very slowly, so a slide never looks frozen. |
| **Staggered rise** | Content rises in piece by piece instead of appearing all at once. |
| **Pop** | Tags and badges pop in with a small bounce. |
| **Growing bars** | Chart bars and timeline bars grow from left to right. |
| **Count-up numbers** | The big figures count up from zero to their real value, then land with a small pop. Chart values count along with their bars. |
| **Handwriting** | Handwritten remarks are written out as if by a pen. |
| **Pen strokes** | Hand-drawn arrows, circles and underlines draw themselves. |
| **Click-to-reveal** | Key findings appear one at a time as the presenter clicks, each with a brief highlight. |
| **Fly-in** | The four Jira screenshots fly into place from the four corners, around a "+" that draws itself. |
| **Spinning rings** | On the closing slide the team circle turns slowly. |
| **Slide change** | Each slide fades into the next while the content glides in the direction you are moving — forward or back. |

Pictures cannot show this — [open the presentation](https://hms-depi.web.app) to see it move.

## The team

**Team (A)** — DEPI / GIZ5 / SWD6

| Member | Hospital system area | API area |
|---|---|---|
| **Alaa Ahmed Abdelghany Shehata** — team leader, test lead, scrum master | Doctors | Authentication |
| **Esraa Fathy Abdullah Saleh** | Patients | Update Account & User Account Details |
| **Madiha Mahmoud Aboelaez Mahmoud** | Appointments | Products & Brands |
| **Shaza Rabee Mohamed Mohamed** | Billing | Search Products |
| **Toqa Adel Mohamed Mohamed** | Admissions | Account Creation & Deletion |

The automation framework, its project skeleton and the core tests were built and owned by the whole team together.

## Tools used

| Purpose | Tool |
|---|---|
| Planning and task tracking | Jira |
| Test cases and bug reports | Microsoft Excel |
| API testing | Postman |
| Automated tests | Selenium WebDriver, Java, TestNG, Maven |
| Working together on the code | Git and GitHub |
| Running the hospital system for testing | Docker and PostgreSQL |

## Links

- **Presentation:** [hms-depi.web.app](https://hms-depi.web.app)
- **The team's project repository:** [DEPI_GIZ5_SWD6_Final-Project_Team1 — Hospital Management System](https://github.com/Alaa2391/DEPI_GIZ5_SWD6_Final-Project_Team1_-Hospital-Mangement-System-)
