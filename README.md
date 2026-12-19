# VEXcode VR Drawing Lab

**PLTW Gateway · Automation and Robotics — Interactive Classroom Resource**

**Version:** 2.2.0 — Guided Drawing Plans & Test in VEXcode VR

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

The reference page supports students as they develop good programming habits. It includes a worked letter L example, sequential and modular block programming examples, turning methods and distance calculations, pen control, debugging strategies, lettering design comparisons, and optional enrichment involving reusable procedures, repeat loops, and polygon-based curve approximation.

## Learning Workflow

**Plan → Write pseudocode → Program → Test & refine → Document**

The lab provides graduated support so students can work independently before requesting additional assistance.

| Learning stage | Purpose |
| --- | --- |
| **Plan It** | Develop a design and write original pseudocode. Optional Show distances / Show turns overlays, direction arrows, and a complete numbered movement list help students compare their estimates. |
| **Guide Me** | Generate suggested pseudocode and a coordinate-based program plan when additional support is needed. Students estimate relative turns (or optional absolute headings) and distances. Guide Me reveals both hints in the same numbered movement list instead of showing a separate plan. The full pseudocode download contains the setup, relative turns (or headings), distances, and finish instructions; students decide pen positions. |
| **Test & Refine** | Build the program directly in VEXcode VR, test one section at a time, and adjust turns, distances and pen positions. |
| **Show Solution** | Provide educators with complete reference plans, code representations, and native Blocks project export through Teacher Mode. |

Students do not need to use every tool to complete the activity. Planning and programming independently remain the primary goals.

## Student and Teacher Modes

**Student Mode** is the default experience. It emphasizes original designs, student-written pseudocode, whole-number calculations, optional planning guidance, and feedback without displaying complete generated code solutions.

**Teacher Mode** provides additional instructional and reference tools, including:

- Complete pseudocode and movement plans
- Visual Blocks instructions and Python reference code, with copy and download options where available
- Downloadable native VEXcode VR Blocks projects (`.vrblocks`) and an illustrative connected-block preview
- Curved lettering and adjustable curve detail in the Initials workspace
- Adjustable numerical precision and predicted position error
- Sequential or reusable My Blocks / function-based program structures in the reference views
- Optional optimization of consecutive straight movements

Teacher Mode is a classroom scaffolding mechanism, not secure authentication. The public website must not be used to protect confidential information or sensitive assessment materials.

## Native VEXcode VR Blocks Export

Teachers can generate an editable VEXcode VR project from either the Initials or Custom Art workspace. The native exporter uses the same command model as the existing reference code tools, retaining the selected movement precision, optimization, and pen commands. All generation occurs in the browser; no additional server, API key, or subscription is required by the Drawing Lab.

### Teacher workflow

1. Open Initials or Custom Art and prepare a drawing.
2. Enter Teacher Mode and open **Show Solution**.
3. Expand **Native VEXcode VR Blocks export** and review the connected-block preview.
4. If the reference uses My Blocks, choose **Native My Blocks** or **Sequential Blocks**, then select **Download VEXcode VR Blocks (.vrblocks)**.
5. Open [VEXcode VR](https://vr.vex.com/) (not VEXcode V5) and load the downloaded project from your device.
6. Verify that the free **Art Canvas** playground is selected, run the program, and compare the result with the drawing preview.
7. Inspect and modify the actual Blocks in VEXcode VR as needed.

The preview on the Drawing Lab is illustrative, not an embedded VEXcode VR editor. The downloaded `.vrblocks` file contains the editable program.

### Current capabilities and limitations

| Feature | Native export behavior |
| --- | --- |
| Sequential movement | Connected native drivetrain blocks, including relative turns (default), absolute headings (optional), and distances |
| Robot setup | Drive and turn velocity blocks |
| Drawing | Pen up/down and supported black, red, green, and blue colors |
| Precision and optimization | Inherits the settings of the shared command model |
| My Blocks | Native definitions, calls and numerical parameters are preserved when Native My Blocks is selected; Sequential Blocks expands procedures and substitutes their arguments. |
| Comments | Optional experimental comment blocks; disabled by default |
| Playground | Generated projects contain Art Canvas metadata (`ArtCanvas`), based on a native VEXcode VR 4.70.1 project. Verify playground selection after import. |

VEXcode VR controls its own project format and runtime; future changes to that format may require compatibility updates. Always verify the downloaded program in VEXcode VR before using it as a classroom reference.

## Classroom Connections

The Drawing Lab connects introductory robotics with concepts across technology education, computer science, engineering, and mathematics:

| Concept | Application in the lab |
| --- | --- |
| Algorithm design | Break a drawing into an ordered sequence of robot movements. |
| Pseudocode | Describe program behavior before constructing executable instructions. |
| Coordinate geometry | Identify start and end points and calculate movement distances. |
| Measurement and turning | Apply millimeters, left/right turns, optional absolute headings, and diagonal distance planning. |
| Sequencing and state | Coordinate drivetrain commands with pen position and color. |
| Modularity and iteration | Explore reusable My Blocks and repeat loops when appropriate. |
| Testing and debugging | Compare predicted and actual drawings, identify errors, and revise instructions. |
| Engineering design | Balance legibility, complexity, precision, and efficiency. |

The activities support a progression from structured practice to original design. Advanced programming features are optional and are not required to complete Activity 1.0a.

## Using the Drawing Lab

1. Open the [VEXcode VR Drawing Lab](https://mamante.github.io/vexcode-vr-drawing-lab/).
2. Begin with Initials or Custom Art and develop a design on the planning grid.
3. Write pseudocode and calculate the required turns (or headings), distances, and pen positions.
4. Use the optional planning guide as needed. Test directly in VEXcode VR.
5. Open [VEXcode VR](https://vr.vex.com/) and select a Blocks project with the Art Canvas playground.
6. Build the program, including any required pen-up positioning, then run, test, and refine it.
7. Capture a screenshot of the actual VEXcode VR code and playground and complete the assigned classroom document.

The planning grid uses a 10 × 10 grid representing 2,000 × 2,000 mm, with 200 mm major grid spaces. Art Canvas resets the robot to the playground center. Our relative drawing origin is the center of the lower-left cell, 900 mm south and 900 mm west of the modeled spawn. Both workspaces show the actual start, dashed pen-up setup and drawing origin. Generated programs already include this setup once. Student-numbered plans begin at the drawing origin after setup. Saved artwork coordinates are unchanged. The recommended drawing area spans 1,800 mm between outer cell centers.

The Drawing Lab uses an ideal geometric preview rather than a physics simulation. Actual robot motion, pen placement, starting position, rounding, and canvas boundaries can affect results. The preview is not a substitute for testing in VEXcode VR or documenting the actual program.

The activities can be completed using Blocks and Art Canvas on the free VEXcode VR tier. Python is provided as a reference for comparing programming representations; running Python text projects requires a supported paid license. Visual block instructions are reference material; the separate Teacher Mode native export generates importable `.vrblocks` projects.

## Resource Files

The repository contains the static HTML, CSS, and JavaScript used to deliver the interactive website.

| File | Purpose |
| --- | --- |
| `index.html` | Initials workspace and letter planning activities |
| `artwork.html` | Custom artwork design, tracing, planning, and testing tools |
| `resources.html` | Programming examples, best practices, and enrichment |
| `grid-workspace.css` / `grid-workspace.js` | Shared planning grid and workspace features |
| `student-guide.js` | Student planning and guidance tools |
| `planning-hints.js` | Optional grid overlay, movement list, and shared hint values |
| `code-tools.js` | Shared command model, code representations, planning, and programming utilities |
| `vrblocks-export.js` | Native `.vrblocks` serialization, procedure expansion, preview generation, and download controls |
| `vrblocks-export.css` | Connected-block preview and export interface styling |
| `letter-styles.js` | Lettering geometry and style definitions |
| `teacher-mode.css` / `teacher-mode.js` | Teacher reference interface and mode controls |
| `site-chrome.css`, `block-colors.css`, `learning-stages.css`, `activity-layout.css` | Shared navigation, visual styling, and activity layouts |

The public repository does not host protected PLTW instructional documents, classroom assignment submissions, or student records. Assigned materials are distributed separately through Technology B Google Classroom.

The site is designed to run in a web browser; actual VR robot programs are built or loaded and executed separately in VEXcode VR.

## Technical Architecture

### Turning methods

Relative left/right turns are the default in both workspaces. Students can choose absolute compass headings instead without changing the design. The suggested movements and pseudocode follow the selected turning method. Students check their actual program in VEXcode VR rather than re-entering moves on this site. The pen-up setup starts at the Art Canvas center facing up, turns right 180°, drives 900 mm, turns right 90°, drives 900 mm, and turns right 90° to face up at the drawing origin. Include the setup once.

`turn-tools.js` converts the existing coordinate-based absolute command model to relative turns and checks procedure entry orientations. Native export emits `pg_drivetrain_turn_for` for relative turns and `pg_drivetrain_turn_to_heading` for headings. `node test-turn-modes.js` checks path equivalence, setup, sequential and modular exports, and student answer handling. Actual runtime in VEXcode VR must also be tested.

The website runs as static assets on GitHub Pages. The shared code generator (`code-tools.js`) builds a command model containing the main program and optional procedure definitions. Pseudocode, block instructions, Python reference code, and the program plan derive from that model. The native exporter (`vrblocks-export.js`) consumes the same model, preserves native procedures or expands them with their arguments, and serializes the resulting program into Blockly XML embedded in a VEXcode VR JSON project container (file format 2.0.0). The export preview and download use the same prepared program.

## Local Development and Testing

From the repository root, start a local static server:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/ in a browser. Use a separate Git branch for experimental changes and stop the server with Control+C when finished.

Run `node test-turn-modes.js` for the exporter and existing worksheet checks and `node test-planning-hints.js` for hint value, label layout, and movement replay checks.

Before publishing changes, verify:

- Both student planning grids start with distance and turn hints off; toggle each independently, switch turning methods, change letters, dimensions, strokes and imported artwork. Check the numbered movement list, estimated travel, Guide Me button (reveals both switches and scrolls to the same movement list), and full pseudocode download and direction arrows. Hidden pen-up paths are not labeled; all moves remain in the list. Check crowded art and full-screen mode, and verify hints do not intercept clicks. Teacher Mode does not show the student hint controls.

- Student Mode does not display teacher solution or native export controls.
- Initials and Custom Art reference solutions update when drawing settings change.
- Native export previews and downloaded projects reflect the current drawing, precision, pen colors, and optimization settings.
- Both sequential and procedural reference programs export and execute correctly (test native definitions, numeric parameters, repeated calls and expanded sequential equivalents).
- Downloaded files load in VEXcode VR and draw the expected design on Art Canvas.
- Existing planning tools, Python export, and teacher controls continue to work. The student command-entry worksheet and simulator are no longer displayed; the Test & Refine checklist links to VEXcode VR.

### Ongoing maintenance

- Validate optional comment blocks against native projects.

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
