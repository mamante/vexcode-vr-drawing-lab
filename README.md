# VEXcode VR Drawing Lab

**PLTW Gateway · Automation and Robotics — Interactive Classroom Resource**

**Live Website:** https://mamante.github.io/vexcode-vr-drawing-lab/

## About This Project

The *VEXcode VR Drawing Lab* is an interactive learning resource developed for Technology B students at Perry Junior High School in the New Hartford Central School District. It supports Activity 1.0a — Initials & Custom Art Using VEXcode VR — by connecting geometric reasoning, computational thinking, and robot programming through drawing challenges.

Rather than simply providing finished programs, the lab guides students through planning a design, writing pseudocode, calculating robot movements, building a program, and testing and refining their work in VEXcode VR.

**The central idea: a successful drawing is not just the finished product; it is the result of a plan that students can explain, implement, test, and improve.**

## What's Included

### Initials

Students explore letters A–Z individually or combine up to three letters into a single design. They can adjust letter height, width, spacing, and placement, compare Angular Block and Square Block lettering styles, and examine numbered movement paths on an interactive planning grid.

The assigned activity asks students to plan their first initial and program their first and last initials. The additional options support practice and exploration.

### Custom Art

Students apply the same programming concepts to original artwork using an interactive coordinate grid. The workspace supports:

- Editable example designs for inspiration
- Drawing and editing connected strokes, including pen color and pen-up travel
- Direct coordinate entry, adjustable grid spacing, and movement numbering
- Importing SVG, PNG, and JPG images as editable traced paths
- A sample butterfly for exploring the effects of tracing detail
- Saving and reopening editable artwork files

Image tracing works best with simple, high-contrast line art. Imported images are processed in the browser; tracing does not reproduce photographic details or filled regions as such.

### Programming Resources

The reference page supports students as they develop good programming habits. It includes a worked letter L example, sequential and modular block programming examples, heading and distance calculations, pen control, debugging strategies, lettering design comparisons, and optional enrichment involving reusable procedures, repeat loops, and polygon-based curve approximation.

## Learning Workflow

**Plan → Write pseudocode → Program → Test & refine → Document**

The lab provides graduated support so students can work independently before requesting additional assistance.

| Learning stage | Purpose |
| --- | --- |
| **Plan It** | Develop a design and write original pseudocode, with an option to download the plan. |
| **Guide Me** | Generate suggested pseudocode and a coordinate-based program plan when additional support is needed. Students determine headings, distances, and pen control. |
| **Check My Work** | Calculate movements, check answers, and preview a student-entered sequence of headings, distances, and pen positions. |
| **Show Solution** | Provide educators with complete reference plans and code representations through Teacher Mode. |

Students do not need to use every tool to complete the activity. Planning and programming independently remain the primary goals.

## Student and Teacher Modes

**Student Mode** is the default experience. It emphasizes original designs, student-written pseudocode, whole-number calculations, optional planning guidance, and feedback without displaying complete generated code solutions.

**Teacher Mode** provides additional instructional and reference tools, including:

- Complete pseudocode and movement plans
- Visual Blocks instructions and Python reference code, with copy and download options where available
- Curved lettering and adjustable curve detail in the Initials workspace
- Adjustable numerical precision and predicted position error
- Sequential or reusable My Blocks / function-based program structures
- Optional optimization of consecutive straight movements

Teacher Mode is a classroom scaffolding mechanism, not secure authentication. The public website must not be used to protect confidential information or sensitive assessment materials.

## Classroom Connections

The Drawing Lab connects introductory robotics with concepts across technology education, computer science, engineering, and mathematics:

| Concept | Application in the lab |
| --- | --- |
| Algorithm design | Break a drawing into an ordered sequence of robot movements. |
| Pseudocode | Describe program behavior before constructing executable instructions. |
| Coordinate geometry | Identify start and end points and calculate movement distances. |
| Measurement and headings | Apply millimeters, absolute headings, and diagonal distance calculations. |
| Sequencing and state | Coordinate drivetrain commands with pen position and color. |
| Modularity and iteration | Explore reusable My Blocks and repeat loops when appropriate. |
| Testing and debugging | Compare predicted and actual drawings, identify errors, and revise instructions. |
| Engineering design | Balance legibility, complexity, precision, and efficiency. |

The activities support a progression from structured practice to original design. Advanced programming features are optional and are not required to complete Activity 1.0a.

## Using the Drawing Lab

1. Open the [VEXcode VR Drawing Lab](https://mamante.github.io/vexcode-vr-drawing-lab/).
2. Begin with Initials or Custom Art and develop a design on the planning grid.
3. Write pseudocode and calculate the required headings, distances, and pen positions.
4. Use the optional planning guide and checking tools as needed.
5. Open [VEXcode VR](https://vr.vex.com/) and select a Blocks project with the Art Canvas playground.
6. Build the program, including any required pen-up positioning, then run, test, and refine it.
7. Capture a screenshot of the actual VEXcode VR code and playground and complete the assigned classroom document.

The planning grid uses a 10 × 10 grid representing 2,000 × 2,000 mm, with 200 mm major grid spaces. Its relative origin is the center of the lower-left cell. The recommended drawing area spans 1,800 mm between outer cell centers.

The Drawing Lab uses an ideal geometric preview rather than a physics simulation. Actual robot motion, pen placement, starting position, rounding, and canvas boundaries can affect results. The preview is not a substitute for testing in VEXcode VR or documenting the actual program.

The activities can be completed using Blocks and Art Canvas on the free VEXcode VR tier. Python is provided as a reference for comparing programming representations; running Python text projects requires a supported paid license. Generated visual block instructions are reference material, not importable VEXcode VR project files.

## Resource Files

The repository contains the static HTML, CSS, and JavaScript used to deliver the interactive website.

| File | Purpose |
| --- | --- |
| `index.html` | Initials workspace and letter planning activities |
| `artwork.html` | Custom artwork design, tracing, planning, and testing tools |
| `resources.html` | Programming examples, best practices, and enrichment |
| `grid-workspace.css` / `grid-workspace.js` | Shared planning grid and workspace features |
| `student-guide.js` | Student planning and guidance tools |
| `code-tools.js` | Shared code representation and programming utilities |
| `letter-styles.js` | Lettering geometry and style definitions |
| `teacher-mode.css` / `teacher-mode.js` | Teacher reference interface and mode controls |
| `site-chrome.css`, `block-colors.css`, `learning-stages.css`, `activity-layout.css` | Shared navigation, visual styling, and activity layouts |

The public repository does not host protected PLTW instructional documents, classroom assignment submissions, or student records. Assigned materials are distributed separately through Technology B Google Classroom.

The site is designed to run in a web browser; the actual VR robot programs are built and executed separately in VEXcode VR. Educators exploring the source can open `index.html` with the accompanying assets or use a local static web server.

## About the Developer

**Mike Amante**  
Technology Teacher  
Perry Junior High School · New Hartford Central School District  
New Hartford, New York

Apple Distinguished Educator | Google Certified Innovator & Trainer | Project Lead The Way Master Teacher | SUNY Master Teacher

Mike teaches Technology Education, AP Computer Science Principles, and Emerging Technologies. His work focuses on connecting computer science, engineering, emerging technologies, and artificial intelligence with authentic learning experiences.

## Connect

- **Email:** [mamante@nhart.org](mailto:mamante@nhart.org)
- **GitHub:** [github.com/mamante](https://github.com/mamante)

## Explore the Resources

- **[Visit the VEXcode VR Drawing Lab](https://mamante.github.io/vexcode-vr-drawing-lab/)**
- [Initials](https://mamante.github.io/vexcode-vr-drawing-lab/index.html)
- [Custom Art](https://mamante.github.io/vexcode-vr-drawing-lab/artwork.html)
- [Programming Resources](https://mamante.github.io/vexcode-vr-drawing-lab/resources.html)
- [Open VEXcode VR](https://vr.vex.com/)
- [Official VEXcode VR reference](https://api.vex.com/vr/)

---

*Developed as an independent classroom resource to support planning, computational thinking, geometric reasoning, and creative robot programming. Not affiliated with or endorsed by VEX Robotics or Project Lead The Way.*
