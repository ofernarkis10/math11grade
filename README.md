# מתמטיקה לכיתה יא׳ · Math for Grade 11 (5 units)

A static website of study and practice pages in mathematics for 11th-grade students in Israel at the 5-unit (5 יחידות לימוד) level, following the Israeli Ministry of Education curriculum.

The pages are in Hebrew (right-to-left). Each page explains one topic in depth — the meaning of the topic, the formulas and where they come from, solution methods and common mistakes — and then gives graded practice questions with full, hidden solutions.

## Viewing the site

- **Locally:** open `index.html` in any browser. No build step, server or installation is needed. Formulas are typeset by KaTeX, which loads from a CDN, so an internet connection is needed for them to display.
- **Online:** the repository is set up for GitHub Pages. When Pages is enabled for the `main` branch, the site is served at `https://ofernarkis10.github.io/math11grade/`.

`index.html` is the whole navigation of the site, in one file. It holds the list of every topic and document (the `TOPICS` data at the bottom of the file) and shows one view at a time, chosen by the part of the URL after `#`:

- `index.html` — the home page: one card per topic, plus a card for the homework list.
- `index.html#<topic-id>` — one topic (for example `#sequences`): its documents in order, with a short description of each, and links to the previous and next topic.
- `index.html#homework` — every homework on the site, grouped by topic.
- `index.html#q=<text>` — search results: every document, from all topics, whose title or description contains the text. The search box at the top of every view searches as you type; it ignores niqqud, geresh/gershayim and quote marks, and highlights the matches. It searches only the titles and descriptions, not the content of the pages.

## Contents

| Topic | File | Description |
|---|---|---|
| Curriculum | `curriculum-5units-grade10-11.html` | Reference: the 5-unit syllabus for grades 10–11, by subject |
| Glossary | `glossary.html` | Reference: all 111 terms used on the site, by topic, with definitions, formulas, English names, links to the pages that use them, and a search box |
| Homework | `index.html#homework` | List of every homework / assignment on the site, grouped by topic, built automatically from the documents marked `homework:true` |
| Summer work | `summer-work-grade10-5units.pdf` | PDF: summer assignment given at the end of grade 10 (29 questions: polynomials, rational functions, geometry without circles, composite functions), with links to answers |
| | `summer-work-geometry-solutions.html` | Worked solutions to the 10 geometry questions of the summer work, with the theorems used in each step |
| | `summer-work-calculus-solutions.html` | Worked solutions to the 14 calculus questions of the summer work (polynomials and rational functions), with sign tables and graphs |
| Basic material (topic id basics) | `basics-01-exponent-laws-presentation.html` | Class presentation: laws of exponents and roots |
| | `basics-02-exponent-laws-worksheet.html` | Worksheet: 30 multiple-choice questions on exponents and roots, no solutions on the site |
| | `equations-01-quadratic-common-denominator.html` | Explanation: quadratic equations with denominators, solved with a common denominator and factoring; the method in 7 steps, 6 problem types (numeric denominators, variable in the denominator, proportion, two different linear denominators, difference-of-squares denominator, trinomial denominator), one worked example per type with a check, common mistakes and 4 practice equations with final answers |
| | `equations-02-practice.html` | Practice: 40 equations by problem type (5 numeric denominators, 5 variable in the denominator, 10 proportions, 10 difference-of-squares denominators, 10 trinomial denominators; no type ד, two different linear denominators), some with an excluded solution; folding full solutions in the site format and an answers table |
| Sequences | `sequences-00-overview.html` | Overview of all sequence types |
| | `sequences-01-arithmetic.html` | Arithmetic sequences |
| | `sequences-02-geometric.html` | Geometric sequences |
| | `sequences-03-infinite-series.html` | Infinite convergent geometric series |
| | `sequences-04-recursive.html` | Recursively defined sequences |
| | `sequences-05-general-term.html` | Sequences given by a general-term formula |
| | `sequences-06-mixed.html` | Mixed and combined sequences |
| | `sequences-07-induction.html` | Mathematical induction |
| | `sequences-08-summary-table.html` | Summary table: one row per sequence type, with the same columns for all (definition, recursion, general term, sum, three consecutive terms, monotonicity, how to prove, finding n, common mistakes) |
| | `sequences-09-homework.html` | Homework to hand in: 60 consolidation-level questions (20 arithmetic, 20 geometric, 20 infinite series), questions only, print-ready |
| Lesson contents (`#lesson-contents`, group lessons) | `lesson-contents-2026-12-06.html` | Lesson contents for 6.12.2026: polynomial algebra, equations with a quadratic expression in the denominator, then problems with degree 1 and 2 functions (exercises and presentations) and the link between a function and its derivative |
| | `lesson-contents-2026-12-07.html` | Lesson contents for 7.12.2026: reminder of polynomial derivatives, then derivatives of composite functions (chain rule, power of an expression), with links to the matching presentations, explanation, exercises and solutions |
| Derivatives of composite functions | `composite-derivatives-01-rules.html` | The chain rule and the rules derived from it, with worked examples |
| | `composite-derivatives-02-exercises.html` | 60 derivative-only exercises without trigonometric functions, grouped by formula (chain rule: split a given composite into outer/inner, product, quotient, power, root, reciprocal; ten each, one formula per printed page), questions only |
| | `composite-derivatives-03-solutions.html` | Answers table and detailed solutions to the 25 exercises, grouped by formula |
| | `composite-derivatives-04-trig-exercises.html` | 16 graded exercises with sin, cos and tan (questions only) |
| | `composite-derivatives-05-trig-solutions.html` | Answers table and detailed solutions to the 16 trigonometric exercises |
| Euclidean geometry | `geometry-00-deductive-system.html` | Deductive system: definitions, theorems and converses, counterexamples and quantifiers, necessary and sufficient conditions, proof by contradiction |
| | `geometry-00a-angles-parallels.html` | Angles: adjacent and vertical angles, parallel lines and a transversal (corresponding, alternate, co-interior) and the converse, angle sum in a triangle and a polygon, exterior angle; worked examples and practice with solutions |
| | `geometry-00b-congruence.html` | Triangle congruence: SAS, ASA, SSS, what is not enough, writing two-column proofs, worked examples and practice with solutions |
| | `geometry-00b2-congruence-questions.html` | 26 congruence questions in five rising levels (identify the theorem, direct proofs, proofs with an intermediate step, two-stage proofs, challenge), each with a figure and a detailed solution |
| | `geometry-00c-congruence-simulations.html` | Interactive constructions. Part A, congruence: why SAS, ASA, SSS and SSA (angle opposite the longer side) give a unique triangle, and why SSA (opposite the shorter side) and AAA do not. Part B, similarity: scaling (sides × k, area × k²), building triangles from AA, SAS and SSS similarity data, Thales with a moving point, similarity in a right triangle |
| | `geometry-00c2-similarity-to-congruence.html` | Similarity-first simulations: scaling, AA, SAS and SSS similarity, Thales, right-triangle similarity, then congruence as similarity with ratio k = 1 (overlay constructions), and why SSA and AAA are not enough |
| | `geometry-00d-quadrilaterals.html` | Quadrilaterals: parallelogram, rectangle, rhombus, square, trapezoid, kite (definitions, properties, recognition theorems), triangle and trapezoid midsegments, comparison table; worked proofs and practice with solutions |
| | `geometry-01-loci-triangle-centers.html` | Loci, the four special points of a triangle, fourth congruence theorem, converse of Pythagoras |
| | `geometry-02-circle.html` | The circle: chords, arcs, inscribed and central angles, cyclic quadrilaterals, tangents, constructions |
| | `geometry-03-similarity.html` | Proportion and similarity: Thales, similarity theorems, angle-bisector theorem, similarity in right triangles and in the circle |
| Trigonometric functions | `trigonometry-00-unit-circle.html` | Explanation: what sine and cosine are on the unit circle — measuring an angle, the point (cos α, sin α), link to the right triangle, special values, signs by quadrant and range; interactive lab and 13 questions with the thinking behind each solution |
| | `trigonometry-08-functions.html` | Explanation: sin, cos and tan as functions of the angle (degrees) — angles beyond 360° and negative angles, tan as the slope of OP and the line x = 1 (signs, special values), sin² + cos² = 1, the three graphs built from the circle in three labs, domain, range, period, zeros, extrema, asymptotes, symmetries (−α, 180° ± α), summary table, common mistakes; 12 questions in three levels |
| | `trigonometry-06-radians.html` | Explanation: radians (arc equal to the radius), 180° = π and converting degrees ↔ radians, fractions of a circle; the main table of all multiples of 30° and 45° with radians, quadrant and exact cos and sin, all angles on one circle, an interactive lab, how to remember the table, DEG/RAD calculator mode; 12 questions with the thinking behind each solution |
| | `trigonometry-09-unit-circle-presentation.html` | Presentation (1024×768): a ray from the center turns a full circle from 0° and stops at every known angle (multiples of 30°, 45°, 60°, 90° — 17 stops), showing P, cos (green) and sin (purple) with exact and decimal values; beside it a table of all the angles (degrees, radians, cos, sin, tan) with the current row highlighted; click a table row or an angle on the drawing to jump to it; auto play or manual steps, speed and pause selectors, keyboard arrows. Slide 2: the ray turns 7 rotations (2 with negative x, then 5 positive) while the graph of y = sin x is drawn beside it (x axis in radians −4π–10π or degrees −720°–1800°, switchable; each rotation marked), with a scrub slider and speed selector. Slide 3: sin close-up — one negative and one positive rotation, larger circle, ticks every π/2 (90°) and guide lines at ±0.5; shows that sin is odd (mirror point at −x through the origin, live check sin(−x) = −sin x). Slide 4: the same for cos (the green x-segment is turned onto the y axis and carried to the graph). Slide 5: cos close-up, like slide 3; shows that cos is even (mirror point across the y axis, live check cos(−x) = cos x). Slide 6: tan (the radius extended to the line x = 1, the height of the meeting point carried to the graph; asymptotes dashed; y from −3.4 to 3.4). Slide 7: tan close-up — one negative and one positive rotation, ticks every π/2, y axis from −8 to 8; the circle keeps its own larger scale (the value of T is written beside it and the graph point links to the y axis), shows that tan is odd (mirror point through the origin, live check tan(−x) = −tan x) |
| Circle motion – basics (topic id circle-motion-basics; files keep the trigonometry- prefix) | `trigonometry-01-polar-wheel.html` | Explanation: polar coordinates (degrees), sin and cos for any angle, a point on a standing and on a moving wheel, angular velocity, and the guiding question (speed of a point on a rolling wheel); interactive simulations |
| | `trigonometry-02-linear-vs-wheel.html` | Explanation: linear motion from A to B and motion on a wheel solved with the same five steps (data, the path equation: line y = mx + b or circle, the parameter from the time, x from the parameter, y by substituting x in the path equation), with a figure of the path for every example; parallel term map, a side-by-side simulation and four pairs of parallel solved examples |
| | `trigonometry-03-wheel-exercises.html` | 21 graded wheel problems with full solutions, up to the speed of a point on a rolling wheel relative to the ground |
| | `trigonometry-04-linear-vs-wheel-exercises.html` | 4 pairs of parallel questions (a straight line beside a wheel) for page 02, solved with the same five steps; folding solutions with a figure of the path |
| | `trigonometry-05-wheel-homework.html` | Homework to hand in: 12 questions on a point on a rotating wheel (position after a time; inverse and combined questions), questions only, print-ready |
| | `trigonometry-07-moving-wheel-exercises.html` | 20 questions on a point on a moving wheel (center on a line + rotation; rolling without slipping), three levels; every solution opens with the data in math notation, then the thinking, steps, answer, check and explanation |
| Wheel motion and the rolling wheel | `wheel-motion-00-theory.html` | Theory: the linear equation of the center (start point A(x_A, y_A), vₓ, v_y from two points, speed and angle), the rotation equation in degrees (θ₀ and ω from revolutions, period, rpm, two angles; sign = direction), the general formula with its 7 components and a five-step method, the rolling wheel without slipping (one circumference per revolution), two worked examples |
| | `wheel-motion-01-simulator.html` | Interactive simulator of the general formula with a rolling-wheel mode (cycloid) |
| | `wheel-motion-02-substitution.html` | 24 easy first questions: all components given (or the formula already written), substitute only: center, angle, offset, the full formula, a rolling wheel, a calculator angle |
| | `wheel-motion-03-center-velocity.html` | 18 questions: finding the center's velocity components and start position from the data, three levels |
| | `wheel-motion-04-angular-velocity.html` | 20 questions: finding θ₀ and ω in degrees per second from revolutions, period, rpm, two angles, words and coordinates |
| | `wheel-motion-05-rolling-wheel.html` | 18 questions: rolling without slipping: center speed from the rotation, rotation from the center speed, the radius; rolling left, diameter and unit conversion |
| | `wheel-motion-06-cart-speed.html` | Explanation: the speed of the cart from the motion of its wheel — one circumference per revolution, v = L·n = 2πRn (L = circumference; C is the center, P the point on the wheel), formulas by what is given (radius, diameter, circumference, period, rpm, degrees or radians per second), the reverse direction, two wheels on one cart, four worked examples, common mistakes |
| | `wheel-motion-07-cart-speed-exercises.html` | 20 questions: cart speed from the wheel's rotation speed, radius and circumference and back, unit conversions, multi-step questions (tractor, bicycle gears, travel time, speedometer with bigger tyres) |
| | `wheel-motion-08-combined.html` | 18 combined questions: fill the table of 7 components, write the full formula, substitute; free wheel, reading a formula backwards, rolling wheel, matriculation level |
| | `wheel-motion-09-height-to-angle.html` | Explanation: the inverse problem from height to angle and time — y = y_C + R sin θ, isolate sin θ and check |sin θ| ≤ 1, θ₁ = sin⁻¹(…) and θ₂ = 180° − θ₁, from angle to time by the direction of rotation, four worked examples (special angle and time above a height, calculator, rolling wheel, impossible height) |
| | `wheel-motion-10-formula-sheet.html` | Printable formula sheet (one A4 page): the general formula, the center and rotation equations and how to find each component, the rolling wheel, the work order, sin and cos values |
| | `wheel-motion-11-data-table.html` | Printable data table (one A4 page): a blank table of the 7 components to fill in for each question before the final calculation, with one worked row |
| | `wheel-motion-12-review.html` | Review practice (20 questions, 5 levels), one question per screen with numbered and previous/next navigation (all questions in print); step headings are action sentences and can be collapsed to show the solution as a list of headings only. Questions 1–18 on a wheel turning in place: substituting into the motion formula, a height expression for a Ferris wheel, the inverse problem from height to time, the starting angle from a given point, computing a missing value of the formula before substituting (ω from an observation, θ₀ from the starting height and direction, R from the center and a point, ω from the cabin speed with t from the horizontal position; in pairs of a worked example and a practice question), and two cabins on one wheel; questions 19–20 on the wheel of a moving cart (cart speed from the circumference, motion equations, touching the road); an animated wheel inside each solution, shown only when the solution is opened (play, time slider, jump to the times in the question, live readout of t, θ and the position or height) and full solutions in the site format |
| | `wheel-motion-13-homework.html` | Homework 1 (12 questions, 2 levels) parallel to the review page: substitution and height expressions, and computing a missing value of the formula before substituting. Under each question an answer template: the step headings and the general formulas are printed, and every value is a blank to fill in, so the student sees the sequence of actions; no values or answers are given |
| | `wheel-motion-14-homework-2.html` | Homework 2 (6 questions, 2 levels) in the same answer-template format: the inverse problem from height to time and the starting angle from a point, and the wheel of a moving cart |
| **Wheel-motion presentations** (`#wheel-presentations`) | `wheel-presentations-01-giant-wheel-cabin.html` | Animated presentation of one question (cabin on a giant wheel), built for 1024×768: the question is split into data items and sections that are added one by one to the right column, and each one is marked in the simulator on the left (start angle of A, circumference, speed and angular speed from distance = speed × time, the cabin moving for 8 s, B with sin/cos, time to the top). Click an earlier section to return to its state |
| | `wheel-presentations-15-safety-check.html` | Simple story presentation (meant to be shown first) about finding a missing value: Michal, a safety engineer, times a quarter turn of a giant wheel (15 s) because the spec sheet is lost. ω from angle = angular speed × time, period, number of turns in a 5-minute ride, cabin speed vs. the 2 m/s regulation (distance = speed × time). No sine and no angles on the wheel. Modern flat illustration with depth and motion |
| | `wheel-presentations-16-safety-check-worksheet.html` | Printable review worksheet for the safety-check presentation: the story and an answer template for each of the 4 sections |
| | `wheel-presentations-13-live-stream.html` | Story presentation (new question) with dry humor for grade 11: Yehuda, a content creator, live-streams from a giant wheel but has cell signal only above 31 m; Avi, the veteran operator, comments in speech bubbles. Modern flat illustration with depth and motion (parallax layers, birds, a setting sun that follows the story, swinging cabins, camera zoom on the cabin at key moments); a LIVE badge and signal bars appear next to the cabin above the signal line. Sections: ω, drone speed alongside the cabin (distance = speed × time), angles on the signal line, when the stream goes live and when it drops, streaming time per turn, time and height at the top |
| | `wheel-presentations-14-live-stream-worksheet.html` | Printable review worksheet that accompanies the live-stream presentation: the story at the top, and for each of the 7 sections an answer template (thinking, step headings and formulas printed, blanks for every value) for students to fill in by hand during the lesson |
| | `wheel-presentations-04-q1-substitution.html` | Animated presentation of review Q1: substitution in a given position formula — read the components, period, position after 2 s and 8 s (full turn back to A) |
| | `wheel-presentations-05-q3-height-expression.html` | Animated presentation of review Q3: giant wheel height expression — R from diameter, T in seconds, ω, start angle, h(t), height after 60 s and 100 s, horizontal distance from the axis |
| | `wheel-presentations-06-q5-windmill-height.html` | Animated presentation of review Q5: windmill (clockwise) inverse problem — ω, T, the two angles at 30 m, first and second time (slow motion), time above 30 m, all times |
| | `wheel-presentations-07-q6-time-at-height.html` | Animated presentation of review Q6: clockwise wheel from the right side — ω, the two negative angles at 9 m, first/second time, time below 9 m, all times |
| | `wheel-presentations-08-q7-start-angle-from-point.html` | Animated presentation of review Q7: start angle from a point in coordinates (quadrant IV, Δx/Δy triangle), ω, T, position after 2 s, first and second time at the top |
| | `wheel-presentations-09-q9-omega-from-observation.html` | Animated presentation of review Q9: ω from an observation (bottom to center height in 15 s), T, h(t), height after 50 s, first time at the top |
| | `wheel-presentations-10-q11-start-angle-rising.html` | Animated presentation of review Q11: start angle from height and direction (rising, counterclockwise), ω, height after 30 s, first time at the top |
| | `wheel-presentations-02-q12-start-angle.html` | Animated presentation of review question 12 (start angle from starting height and direction), split into 4 sections: angular speed (negative, clockwise) from angle = angular speed × time, the two points at height 20 m and choosing by direction, height after 10 s with the cabin animation, and the first time at the lowest point |
| | `wheel-presentations-03-q13-radius-start-angle.html` | Animated presentation of review question 13 (radius and start angle from the center and a point), split into 5 sections: R from the distance formula (Δx/Δy triangle, then the wheel is drawn), θ from cos/sin and the quadrant, angular speed and period from angle = angular speed × time (5 rev/min), position after 3 s, first time at the leftmost point (−300°) |
| | `wheel-presentations-11-q15-speed-horizontal.html` | Animated presentation of review Q15: ω from the cabin speed (L, T = L/v), angles from the horizontal position (cos), first time, height then, second time |
| | `wheel-presentations-12-q17-speed-horizontal-cw.html` | Animated presentation of review Q17: same type clockwise from the top — L, T, negative ω, angles at x = 6, first time, height, second time |
| Analytic geometry: equations of curves | `analytic-00-overview.html` | Overview: what the equation of a curve means, the five curves as loci, conic sections, one definition for all by focus, directrix and eccentricity (interactive lab), recognizing a curve from Ax² + Cy² + Dx + Ey + F = 0, summary table |
| | `analytic-01-line.html` | The line: slope and m = tan α, y = mx + b (lab), other forms, parallel and perpendicular lines, intersection, distance from a point to a line |
| | `analytic-02-circle.html` | The circle: derivation, meaning of a, b, R (lab), general form and completing the square, point vs circle, line and circle (lab), tangent |
| | `analytic-03-parabola.html` | The parabola: focus and directrix (lab), y² = 2px, meaning of p, four orientations, link to y = ax², shifting, reflective property |
| | `analytic-04-ellipse.html` | The ellipse: sum of distances (lab), x²/a² + y²/b² = 1, a² = b² + c², squashed circle, vertical ellipse, eccentricity, completing the square |
| | `analytic-05-hyperbola.html` | The hyperbola: difference of distances (lab), x²/a² − y²/b² = 1, auxiliary rectangle and asymptotes, conjugate hyperbola, rectangular hyperbola and y = k/x, completing the square |
| Units and motion equations | `units-00-overview.html` | Group overview: reading order, links to all pages, key formulas with the units of each term |
| | `units-01-quantities-and-units.html` | Quantities and units: base and derived units, prefixes, multiplying, dividing and cancelling units like variables, adding only like units |
| | `units-02-unit-conversion.html` | Unit conversion: multiplying by one, km/h ↔ m/s (÷3.6), squared and cubed units, acceleration, conversion chains |
| | `units-03-motion-equations.html` | Motion equations: x = vt and the three constant-acceleration equations, unit check of every term, link to the derivative, checking a formula by its units |
| | `units-04-solving-with-units.html` | Solving with units: five-step method, quadratic equation in time, meeting and chase problems, rates, sanity checks |
| | `units-05-workbook.html` | Workbook: 30 questions in four parts (basic, practice, exam level, circular motion), full solutions with units cancelled in every line, progress ticks |
| | `units-06-circular-motion.html` | Circular motion: the radian as a dimensionless unit, angular velocity ω, period, frequency and rpm, v = ωr and why rad/s × m = m/s, same ω vs same v (rigid body, belt, gears), centripetal acceleration, x = r cos(ωt), rolling wheel |
| | `units-07-force-to-distance.html` | From force to distance: F = ma and the newton, integrals from acceleration to velocity to position (antiderivative and area under the graph), derivatives back to the force, units × s forward and ÷ s back, time-varying force, summary table |
| | `units-08-pool-filling.html` | Pool filling, parallel to page 07: volume (m³, L), flow rate and its conversions, filling time and rate of rise of the water, flow rate as the derivative of volume and volume as its integral, changing and net flow rate, comparison table with motion |
| | `units-09-equations-sheet.html` | Printable equations sheet (one A4 page, no exercises): linear motion and circular motion side by side with units, the bridge s = rθ, v = ωr and centripetal acceleration, conversions and unit rules |
| | `units-10-simulators.html` | Three interactive simulators: linked velocity–time and distance–time graphs (area under v(t) accumulates to the distance, the tangent slope of x(t) is the velocity; sliders, play, a car on a road, negative velocity), the area as a sum of rectangles approaching the integral, and a five-segment velocity builder with its piecewise-linear distance graph |
| | `units-11-pool-simulators.html` | Pool simulators, parallel to page 10: linked flow-rate–time and volume–time graphs (area under Q(t) accumulates to the volume, the tangent slope of V(t) is the flow rate; presets for a steady tap, a tap opening or closing, filling then draining, and a water meter), the volume as a sum of rectangles Q·Δt, and a five-segment flow-rate builder including a draining pump |
| What is a function (`#functions`) | `functions-01-math-language-presentation.html` | Presentation (1024×768), the opening of the functions topic: starts with analytic thinking in two separate stages (build a mathematical model of the situation, then analysis — answering questions), then built on trains and trip planning: math as a language for describing the world (precise, short, one meaning); what it represents — things as names and sets (stations, trains, passengers), quantities as numbers, relations as tables and rules (a timetable); a station name is a mathematical element too; a line map as a representation that keeps only what matters; what we gain: precision, communication, calculation, prediction. Each "next" adds a section on the right and an animated illustration on the left |
| | `functions-02-what-is-a-function-presentation.html` | Presentation (1024×768), continues functions-01 in the train world: a relation between two sets as an arrow diagram (car → train), the definition (each element gets exactly one answer), a relation that is not a function (train → cars), why one answer matters (trip planning) and the function as a machine you can rely on to calculate and predict; two elements with the same answer are allowed; a round trip animated on the line map with a time axis (an arrow is added whenever the train reaches a station): time → place is a function, place → time is not; domain and range (the questions you may ask, the answers you get) with set notation, an element of the second set outside the range, an element outside the domain (next station at the end of the line), the notation f(t) and substituting a time, number functions (distance from Netanya by time, table and graph, with Holon after Tel Aviv) and their domain and range as intervals on the axes; then an 8-slide film: a passenger boards, computes his arrival times, texts a friend when the train reaches Herzliya, reads a book and checks the remaining reading time r(t) = 25 − t on the clock, looks for the friend in Herzliya and does not find him, closes the book before Tel Aviv and gets off on time; summary |
| | `functions-03-train-planning-presentation.html` | Presentation (1024×768), the train company's point of view: each passenger's request (origin, time, destination) is a function; a chain of functions computed live in the page — assignment to the first train leaving at or after the requested time, passengers on board per segment, cars = ⌈n_max / 8⌉, at most 5 cars per train; a slide that states only the company's problem (too few or too many cars) and the way to solve it (split into small questions, each with one answer), then an overview slide before the cars slide follows one passenger through the whole chain, and the next two slides (f and r, then n and k) show each function separately as a drawing, with its domain and range. Cases: 100 random requests (a button draws a new random list and every later slide recalculates), 15 random + 60 conference participants to Tel Aviv (predicting the evening before that 5 cars are not enough, an extra train, cars detached at Tel Aviv), rush hour beyond 5 cars (a message moves the passengers who asked for the latest times to the next train), requests the model is not built to plan — a model for demonstration only — outside its domain (wrong direction, after the last train, a station not in the model, two requests from one passenger). The free-cars function u is shown both as a table and as a 3D bar chart |
| | `functions-04-what-is-an-equation-presentation.html` | Presentation (1024×768): an equation is a condition — substitute values, check whether they satisfy it, and the values that do give true information; solution sets (one, several, many, empty) on number lines; y = 2x + 1 tested point by point, the green points form the line; two trains on a time–distance graph (y = x, y = 32 − 0.6x), the system and its intersection (20, 20) = where and when they pass each other, solved algebraically; one / none / infinitely many solutions; not only lines: the two water reservoirs of the growth-and-decay test, 2,000 · 1.5^t = 16,000 · 0.75^t, by substitution and algebra (2^t = 8, t = 3); circle x² + y² = 25 (antenna range, C the center) and ellipse x²/25 + y²/9 = 1 (sum of distances to two stations) as point sets; inequalities as constraints: n ≤ 40 (5 cars), splitting 63 passengers with x ≤ 40, y ≤ 40, x + y = 63, and the disc x² + y² ≤ 25; summary table |
| | `functions-05-reservoirs-function-equation-presentation.html` | Presentation (1024×768) built on question 1 of the first growth-and-decay test (two reservoirs). Opens with analytic thinking in two separate stages — stage 1: find the components of the functions; stage 2: analysis, answering questions about the system — and lists the questions, one per line, as the goal; every slide is tagged with its stage. Function part: the amount in each reservoir is a function of time; knowing its values answers any question, so first find the components of the functions (a and b) from the given data — A(t) = 2,000 · 1.5^t from the percent, B(t) = 16,000 · 0.75^t from A(3) = B(3). Equation part: an equation is a condition; function questions (substitute t) vs equation questions (find all t): when the amounts are equal (2^t = 8, t = 3), the gap D(t) = A(t) − B(t) after 5 months (11,390.625), when the gap is 4,500 (two solutions: t = 2, and t ≈ 3.9 found by halving the interval); an interactive slider to test conditions; summary |
| Polynomial functions (`#polynomial-functions`, group polynomials) | `polynomial-functions-00-what-is-a-polynomial.html` | Explanation only, first in the topic: what a polynomial and its degree say about an activity, what changes at degree 3 and above (roots, extrema, end behaviour, extrema by the derivative), the five question types on a model (substitution, equation, interpretation, domain, extremum) with how to solve each, and links to the practice pages |
| | `polynomial-functions-01-degree-1-2.html` | Practice, degrees 1 and 2 (the explanation is in the 00 page): seven real examples each with the meaning of every coefficient, an SVG graph and questions with folding full solutions — taxi fare and T-shirt printing profit with the break-even point (degree 1), a thrown ball, a fountain jet, braking distance, ticket revenue and a fenced garden by a wall (degree 2); 21 questions and an answers table |
| | `polynomial-functions-02-higher-degree.html` | Practice, degree 3 and above (the explanation is in the 00 page): four real examples with graphs and full solutions — cardboard box volume, drug concentration in the blood, a roller-coaster drop whose coefficients come from four conditions (degree 3), and the sag of a loaded beam (degree 4); 12 questions and an answers table |
| | `polynomial-functions-03-more-ideas.html` | Ideas bank: a five-step template for building a new question on a model, and 11 activities by degree, each with the model, the meaning of its parts and three suggested questions with short folding answers (electricity bill, draining tank, two phone plans, diving board, bridge arch, path around a garden, league games, polygon diagonals, orange pyramid, parcel size limit, choosing a team of four) |
| | `polynomial-functions-04-film-isometric.html` | Film page (4:29, no sound, isometric infographic style) for the 21 questions of the degree 1–2 practice page: for each activity an isometric illustration with labels for every part of the formula, the model and a graph; each question appears with its type, then the solution, the answer and the point on the graph. Chapters jump to each activity. The video is `polynomial-functions-04-film-isometric.mp4` |
| Lesson: taxi (`#poly-lesson-taxi`, group polynomials) | `polynomial-lessons-01-taxi-presentation.html` | Class presentation (1024×768, 12 sections, opening with a problem slide) on the taxi price P(d) = 12 + 2d: fixed and variable parts, first degree, then three questions (price of 8 km; furthest distance for 50 ₪; where another company Q(d) = 3d charges the same), each followed by a substitution check (table, isometric bars, graph). Same layout as the shirts presentation |
| | `polynomial-lessons-02-taxi-worksheet.html` | Printable worksheet, 8 multiple-choice questions on the taxi price function, with a link to the full solutions |
| | `polynomial-lessons-03-taxi-worksheet-solutions.html` | Full solutions for the taxi worksheet: a regular public page, every solution shown (nothing collapsed), not linked from tests.html |
| Lesson: T-shirts (`#poly-lesson-shirts`, group polynomials)  | `polynomial-functions-05-film-shirts.html` | Film page (2:31, no sound, isometric infographic style) for the T-shirt printing example: building the profit model from cost and revenue, then questions 3–5, each followed by substituting more values (fewer and more shirts) shown in a table, isometric bars (a glass sheet marks zero profit or the target) and the graph, to explain what the answer means. The video is `polynomial-functions-05-film-shirts.mp4` |
| | `polynomial-functions-06-shirts-presentation.html` | Class presentation (1024×768, 14 sections, opening with a problem slide) following the T-shirt film: the cost and revenue functions, a graph of both showing where they meet (n = 50), then the profit function P (kept as 60n − (2,000 + 20n), not simplified) and the three functions together, then questions 3–5, each followed by a substitution-check section (table of values before and after the answer, isometric bars with a glass sheet at zero profit or the target, and the graph). Same layout as the functions presentations: sections accumulate on the right, the drawing on the left, `#N` in the URL opens section N |
| | `polynomial-functions-07-shirts-worksheet.html` | Printable worksheet, 8 multiple-choice questions on the T-shirt example's three functions (cost, revenue, profit): which rule is the cost, substitution, negative profit as a loss, where revenue meets cost, the meaning of P(0), a profit target, the profit added by 10 more shirts. Full solutions in `5uhw79gvzeyh.html`, a regular public page (all solutions shown, listed in this topic; also still in tests.html) |
| | `polynomial-functions-08-shirts-worksheet-answers.html` | Answers only for the shirts worksheet (public): letter and key result per question |
| | `5uhw79gvzeyh.html` | Full solutions for the shirts worksheet: a regular public page, every solution shown; the shirts lesson files keep their polynomial-functions-05…08 names |
| Lesson: derivative (`#poly-lesson-derivative`, group polynomials) | `polynomial-lessons-04-derivative-presentation.html` | Class presentation (1024×768, 13 sections, opening with a problem slide), after the taxi and shirts lessons: the derivative of a first-degree function as its rate of change and slope; P'(d) = 2 and Q'(d) = 3 for the taxis (why the lines meet), C'(n) = 20, R'(n) = 60, P'(n) = 40 for the shirts (derived from the unsimplified form); each meaning checked by substituting a value and the next one; a negative derivative when the selling price is below the cost; then the shop owner drops the price to 30 ₪ after 500 shirts – P'(n) = 30 − 20 = 10 > 0, still a profit, and why he would do it (new buyers, the machine is already paid, keep selling while the derivative is positive) |
| | `polynomial-lessons-05-derivative-worksheet.html` | Printable worksheet, 8 multiple-choice questions on the derivative lesson |
| | `polynomial-lessons-06-derivative-worksheet-solutions.html` | Full solutions for the derivative worksheet: a regular public page, every solution shown |
| Lesson: gravity (`#poly-lesson-gravity`, group polynomials) | `polynomial-lessons-10-gravity-presentation.html` | Class presentation (1024×768, 14 sections, opening with a problem slide): a ball dropped from a 320 m tower – inertia (an asteroid in space, equal gaps), speed as the distance per second – the steps of the position graph, gravity acting all the time (+10 m/s each second), a second-by-second table of speed and distance with a once-a-second picture of the ball (it lands after 8 s at 80 m/s); an animation that carries the ball from the tower to its column in the position graph each second (shown once without stopping, then with a stop every second); accumulating the speeds gives back the position; then the same process shown again in the step-by-step way of the growth functions: v(t + 1) = v(t) + 10 next to the dolphins' f(t + 1) = f(t) · 1.5, speed 10t, distance 5t², a comparison with growth by multiplying, and where −5t² in the ball throw comes from. No air resistance, g ≈ 10 |
| Lesson: ball throw (`#poly-lesson-ball`, group polynomials) | `polynomial-lessons-07-ball-presentation.html` | Class presentation (1024×768, 18 sections, opening with a problem slide), the fifth lesson, after the gravity lesson: first the motion itself (a height column whose ball moves with the point on the graph), then h(t) = 2 + 15t − 5t² as three parts – the starting height, the thrower's push (2 + 15t, a straight line the ball would follow without gravity) and gravity (−5t²) – each part in its own section with only its own graph and a height column moving by that part, a run that adds the parts one by one (the ball moves only by the parts added so far), then their sum; substitution shows the change in height is not constant; the derivative h'(t) = 15 − 10t as the speed (positive rising, 0 at the top, negative falling) is used in every question – the top (also checked with the vertex formula), the two answers for height 12, hitting the floor and the speed at impact; a straight line versus a parabola |
| | `polynomial-lessons-08-ball-worksheet.html` | Printable worksheet, 8 multiple-choice questions on the ball throw and its derivative |
| | `polynomial-lessons-09-ball-worksheet-solutions.html` | Full solutions for the ball worksheet: a regular public page, every solution shown |
| Lesson: fountain (`#poly-lesson-fountain`, group polynomials) | `polynomial-lessons-11-fountain-presentation.html` | Class presentation (1024×768, 18 sections, opening with a problem slide), the sixth lesson: the jet height y(x) = 0.5 + 2x − 0.5x² by distance from the opening; the graph is the shape of the jet (a drop runs along it, with a height column); the three parts (opening height, direction of the jet, gravity) each on its own slide, a step-by-step build, half-metre table, the derivative y'(x) = 2 − x as the slope with tangents, max, landing and its slope, where a 2 m person can stand, comparison with the ball throw. The polynomial and its parts are shown on every slide |
| | `polynomial-lessons-12-fountain-worksheet.html` | Printable worksheet, 8 multiple-choice questions on the fountain and its slope |
| | `polynomial-lessons-13-fountain-worksheet-solutions.html` | Full solutions for the fountain worksheet: a regular public page, every solution shown, not linked from tests.html |
| Lesson: tickets (`#poly-lesson-tickets`, group polynomials) | `polynomial-lessons-14-tickets-presentation.html` | Class presentation (1024×768, 18 sections), the seventh lesson: it opens with the problem (the same 600-seat hall at three prices: how many come and how much money comes in); tickets q(p) = 600 − 5p and revenue R(p) = p(600 − 5p) = 600p − 5p²; the price moves along the tickets line with the rectangle price × tickets (its area is the revenue) and a revenue column; the two parts (if everyone bought, the buyers who left) each on its own slide, a step-by-step build, a table every 20 ₪, the derivative R'(p) = 600 − 10p as what one more shekel adds, the best price, two prices for 10,000 ₪, comparison with the shirts lesson. The polynomial and its parts are shown on every slide |
| | `polynomial-lessons-15-tickets-worksheet.html` | Printable worksheet, 8 multiple-choice questions on the ticket revenue and its derivative |
| | `polynomial-lessons-16-tickets-worksheet-solutions.html` | Full solutions for the tickets worksheet: a regular public page, every solution shown, not linked from tests.html |
| Lesson: the derivative of degree 2 (`#poly-lesson-derivative2`, group polynomials) | `polynomial-lessons-17-derivative2-presentation.html` | Class presentation (1024×768, 14 sections), the eighth lesson, built on the examples: the top of the ball, fountain and tickets graphs; reminder of degree 1; the steps of x² (1, 3, 5, 7) and its derivative 2x with tangents; the rule ax² + bx + c → 2ax + b; the derivative of each example (speed, slope, ₪ per ₪); function above derivative; the vertex formula from f'(x) = 0; maximum or minimum; substituting in the derivative; four-step summary. The rule is shown on every slide |
| | `polynomial-lessons-18-derivative2-worksheet.html` | Printable worksheet, 8 multiple-choice questions on differentiating degree-2 polynomials, the vertex and the meaning of the derivative |
| | `polynomial-lessons-19-derivative2-worksheet-solutions.html` | Full solutions for the derivative-of-degree-2 worksheet: a regular public page, every solution shown, not linked from tests.html |

### Linking to a slide

Every presentation opens at the slide named after `#` in its URL: `functions-03-train-planning-presentation.html#32` opens slide 32, with the earlier sections already in the right panel. While you move between slides, the URL updates to the current slide, so you can copy it from the address bar and share it.

## Structure of a study page

Most study pages combine explanation and practice. A topic can also split them into an explanation page and a separate exercises page (as in the derivatives topic). Every page follows the same layout:

1. **Back link** to the topic's view on the home page (`index.html#<topic-id>`) and a header with the topic name.
2. **Table of contents** for the page.
3. **Explanation:** meaning, formulas, derivations, worked examples and common mistakes.
4. **Practice in three levels:** רמה א׳ (basic), רמה ב׳ (consolidation) and רמה ג׳ (matriculation / בגרות level).
5. **Hidden solutions:** each question has a "הצג פתרון" (show solution) toggle, built with `<details>`, so students try first and check afterwards. When a page is printed, all solutions are shown.

## Rule: every solution explains how it is solved

**This rule applies to the whole site.** Every solution to every question, on every page and at every level (including matriculation level), must include a detailed explanation of how the question is solved, not only the final answer:

- **דרך החשיבה (the thinking):** how to recognise what is asked and what is given, which formula, rule or theorem fits and why, and what to watch out for (units to convert, values to reject, special cases).
- **Numbered steps:** each step with a bold heading that says what is done in the step (see the heading rule below) and the full working, with units where relevant.
- **תשובה (answer):** the final answer on its own line.
- **A check** of the answer whenever there is a natural one (another method, substitution back, a sanity check of the number).

The composite-derivatives solutions (`composite-derivatives-03-solutions.html`) and the units workbook (`units-05-workbook.html`) are reference examples of this structure. Pages written before this rule should be brought up to it when they are next edited. Homework pages are published without solutions, as before (see below).

## Rule: how solutions are written (Hebrew math notation)

**This rule applies to the whole site.** Solutions are written the way students should write answers in Hebrew math notation, so they get used to writing answers correctly:

- **Headings on the right, expressions on the left.** Each step's heading is on its own line, aligned right. Every mathematical expression is on its own line, aligned left, one under the other — also short given values (for example `A(2,1)` and `t_A = 0` are two lines). Hebrew words between expressions stay on the right, in order; a unit (מ׳, מ׳/ש׳, שניות) stays on the line of its expression.
- **Step headings describe the action, not only what is sought.** A heading is a short sentence that says what is done in the step: "מציבים את הגובה בנוסחה ומבודדים את sin θ", "ממירים את זמן הסיבוב לשניות ומחלקים 360° בזמן המחזור", "מחלקים את ההפרשים מהמרכז ברדיוס ומזהים את הרביע של θ₀" — not only "זווית", "זמן מחזור" or "זווית התחלה". Read one under the other, the headings alone explain how the question is solved. Formulas inside a heading are typeset as math. The final "תשובה" and "בדיקה" keep their short labels.
- **Collapsible steps.** On pages that support it, a click on a step heading folds the working under it, and a "רק כותרות" button shows a solution as its list of headings only, so the steps read as an explanation of the solving process (`wheel-motion-12-review.html` is the reference). In print everything is shown.
- **The formula before the numbers.** Wherever a formula is used to compute or extract a value, write the general formula first, then the substitution, then the result: `v_x = (x_B − x_A)/(t_B − t_A) = (14 − 2)/(4 − 0) = 3`, not only `v_x = 12/4 = 3`. The same for an equation that is solved: `x_D = x_A + v_x t_D:  1 + 4t_D = 25 ⇒ t_D = 6`.

- **The type of exercise in every step.** Each solution step is tagged with the type of exercise it solves: **שאלת מרחק** (time, speed or distance — including the linear motion of the center split into x and y, even though it finds the center's position), **שאלת מרחק זוויתי** (angle = angular speed × time: θ = θ₀ + ωt, ω from rpm or period, time from an angle), **שאלת מיקום** (the coordinates of a specific point on the wheel, or its angle from its coordinates or height: x = x_C + R cos θ, sin θ = (y − y_C)/R) and **המרת יחידות**. A step can carry more than one tag. Data and identification steps carry none.

In the wheel-motion pages this layout is produced automatically from the solution data; new pages should follow it, and older pages should be brought up to it when they are next edited.

## Rule: naming points and symbols

**This rule applies to the whole site.**

- **Points in motion questions.** `A` is the start point (`t_A = 0`), `B` the end point or a point at a later time `t_B`, and `D`, `E` … further points as needed. Name the points in the question, and list them with their coordinates in the data step: `A(1,2), t_A = 0, B(9,8), t_B = 2`.
- **Coordinates of a point.** In expressions write `x_A, y_A, x_B, y_B, t_B` — the variable with the point's letter as a small subscript (`\(x_A\)`), never `x_0, x_1` for "start" and "end". Example: `x_A = x_B − v_x t_B`.
- **Reserved letters.** `C` is the center of a circle or wheel (`x_C, y_C`), `P` is the point on the wheel (the moving point), `R` the radius, `d` the diameter, and `L` the circumference (היקף) in the motion topics: `L = 2πR = πd`. Do not use `A`/`B` for anything else in the same question.

## Rule: every homework is also listed in the homework list

**This rule applies to the whole site.** Every homework (עבודת בית) and assignment must appear both in the list of its own topic and in the homework list (`index.html#homework`). This happens automatically: when you add the homework's line to its topic in the `TOPICS` data in `index.html`, mark it with `homework:true`. The homework list, its numbering and its counts (on the list and on the home-page card) are computed from these marks, so there is nothing else to update.

## Rule: how homework and test questions are written

**This rule applies to homework (עבודות בית) and tests (מבחנים) only.** Homework and tests are read alone by students aged 16–17, who find short, condensed wording hard to follow. Questions in class pages (study pages, examples, exercises with solutions, presentations) keep the usual concise format.

**Time limit:** the rule applies to homework and tests **until the end of March 2027**. **From 1 April 2027** homework and test questions return to the usual concise format, like class questions. Existing pages are not rewritten when the period ends.

- **Long, friendly wording.** Tell the situation in full sentences, often as a short story with a person or a place ("דנה קנתה טלפון חדש…"). Say explicitly what is given, what is asked and what to write ("כתבו קודם מהו a, b ו־n").
- **At most 15 words per line.** A formula counts as one word. A longer sentence is split into lines of about equal length, not a full line followed by one or two leftover words.
- **A new line after every sentence that ends with "."** A period inside a number (1.5) or a formula does not count. Part labels ("א.", "ב.") stay on the line of their question.
- **One piece of data per line.** When there are several groups or objects, each gets its own line, starting with "•".
- **Small steps.** Split a long task into parts א׳, ב׳, ג׳, so each part asks one thing, and earlier parts lead to the later ones.
- **Hints in brackets** at the tricky points: "(רמז: …)", "(שימו לב: …)".
- **Same math as the answer key.** Rewording never changes the numbers, so the answer key stays valid.
- **Tests:** the same layout also applies to the questions on the test page and in its answer page.
- **Hints in tests.** If the test shows the solution path (the answer template with steps and formulas written and values blank), keep the hints. If it does not, ask the teacher, each time a test is prepared, whether to add hints.

The growth/decay homework (`exponential-11/12/16/20-homework-*.html`) are the reference examples. In those pages the line breaks are produced from the question text automatically; a new homework or test page should follow the same layout.

## Building and updating index.html

`index.html` is the only navigation file of the site. These rules apply every time it is created or changed.

### Principles

1. **One file for all lists.** Every list of documents (home page, topic lists, homework list, search results) is shown by `index.html`. Do not create separate list pages such as `topic-<id>.html`.
2. **Data and code are separate.** The content is in one place: the `TOPICS` data in the `<script>` at the bottom of the file. The code under it builds every view from that data. Adding, changing or removing a document means editing `TOPICS` only; the code is changed only when the behaviour of the site changes.
3. **Each document is listed once.** A document has exactly one line in `TOPICS`, inside its topic. Every other place it appears (the homework list, search results, counts on the cards) is computed from that line, never copied by hand.
4. **Search covers only the lists.** The search looks in the title (`t`) and description (`d`) of each document and in the topic name, not in the content of the pages. Whatever should be findable must be written in the title or the description.

### Views

The part of the URL after `#` chooses the view:

| URL | View |
|---|---|
| `index.html` | Home page: introduction, the "about" boxes, one card per **main topic** (defined in `GROUPS`) and the homework card. The search bar stays at the top of every view |
| `index.html#<group-id>` | One main topic: a list of its lists, one card per topic, and previous/next main-topic links. A main topic with a single list opens that list directly. Old links `#group-<id>` still work |
| `index.html#<topic-id>` | One topic: breadcrumb (כל הנושאים › main topic), title, lead, count, its documents in order, previous/next links to the other lists of the same main topic |
| `index.html#homework` | Every document marked `homework:true`, grouped by topic, numbered 01, 02, … across the whole list |
| `index.html#q=<text>` | Search results from all topics, grouped by topic (headed "main topic › topic"), with the matches highlighted. The main-topic name is searched too |

`homework` and `q` are reserved and must never be used as a topic id or a main-topic id, and a main-topic id must differ from every topic id (a clash is reported in the browser console). Any other or unknown value after `#` shows the home page. The homework card is the last card on the home page.

### The data: topics

Topics are listed in `TOPICS` in the order of study; this order is the order of the cards and of the previous/next links.

| Field | Meaning | Rules |
|---|---|---|
| `id` | Topic id, used in the URL (`#sequences`) and in the back links of the topic's pages | Lowercase English letters and hyphens. The same as the file-name prefix of the topic's pages. **Never change it after it is published**: the pages, bookmarks and shared links depend on it |
| `title` | Topic name, in Hebrew | Shown on the card, as the title of the topic view and in search groups. It is also searched |
| `count` | Summary under the title, for example `"10 דפים · 297 שאלות"` | Written by hand. **Update it whenever a document is added or removed, or a question count changes** |
| `desc` | Text of the card on the home page | One or two short sentences |
| `lead` | Text under the title of the topic view | May be longer than `desc` |
| `items` | The topic's documents | See below |
| `dated` | `dated:true` adds a date filter above the list (a date picker, week / month / all, previous / next, today); it opens on the current month | Only for lists whose file names contain the date as `YYYY-MM-DD` (now: `lesson-contents`). A week is Sunday to Saturday |

### The data: documents

Each document is one entry in its topic's `items`, in the order of study:

| Field | Meaning | Rules |
|---|---|---|
| `no` | Number shown beside the title | Two digits as a string (`"03"`), equal to the `NN` in the file name |
| `href` | The file | File name relative to the site root. A `.pdf` opens in a new tab automatically |
| `t` | Title | Hebrew, as on the page itself. Searched |
| `q` | Chip on the right: the question count or the kind of page | `"12 שאלות"` for practice and homework (the homework total is calculated from the number before `שאלות`), otherwise a short label such as `"דף הסבר"`, `"דף סיכום"`, `"3 סימולטורים"` |
| `d` | Description | One to three sentences on what the page covers. Plain text; the only HTML allowed is math in `<span class="m">…</span>`. Searched (the text, not the math) |
| `homework` | `homework:true` marks a homework or assignment | Leave it out for any other page. See the rule on homework above |

### Writing the strings

- Every value is a JavaScript string in double quotes, and every entry ends with a comma. **A single missing comma or quote stops the whole page from showing**, so check the page after every change.
- Inside a string use the Hebrew marks ׳ (geresh) and ״ (gershayim), for example `"י״א"`, never a plain `"`. If a plain double quote is unavoidable, write it as `\"`.
- Do not use `&`, `<` or `>` outside a math span; write "ו" instead of `&`.
- Math inside `d`: the span's quotes are escaped and every backslash is doubled, because the text is inside a JavaScript string. Write `<span class=\"m\">\\(S_{n}\\)</span>` for \(S_{n}\). Copy an existing entry (for example `sequences-03-infinite-series.html`) as a model.

### Procedures

- **New page in an existing topic:** add its entry to the topic's `items` in its place, update the topic's `count`, and set the page's back link to `index.html#<topic-id>`.
- **New homework:** as a new page, plus `homework:true`. Nothing else: the homework list, its numbering and the counts on the homework card update themselves.
- **New topic:** add a topic block in its place in the order of study, with all six fields. The card, the topic view and the previous/next links of it and its neighbours are created automatically.
- **Main topics (GROUPS):** the home page shows only main topics. Each is defined in `GROUPS` in `index.html` with `id`, `title`, `desc` and `topics` (the topic ids, in the order of study). **Every topic in `TOPICS` must appear in exactly one main topic**; a topic left out is reported in the console and is reachable only through search. Counts on the cards are computed. A new topic: add its block to `TOPICS` and its id to the `topics` of its main topic. Current main topics: `lessons` (תכולת שיעורים: lesson-contents), `reference` (מסמכי עזר וחזרה: curriculum, glossary, summer-work, basics), `functions-main` (פונקציות וגדילה ודעיכה: functions, exponential), `polynomials` (שיעורים על פולינומים: polynomial-functions and the poly-lesson-* topics), `differential` (חשבון דיפרנציאלי: calculus, snake-method, composite-derivatives), `sequences-main` (סדרות ואינדוקציה: sequences), `wheel` (טריגונומטריה ותנועה על גלגל: trigonometry, circle-motion-basics, wheel-motion, wheel-presentations, units), `geometry-main` (גאומטריה: geometry, analytic), `bagrut` (שאלות בגרות: bagrut-571).
- **Renaming or moving a file:** update its `href` and every link to it in other pages (the glossary links to many pages).
- **Removing a page:** delete its entry and update the topic's `count`.
- **Changing the order:** move the entries; keep `no` equal to the number in the file name.
- **Back link on every page:** `<a class="back" href="index.html#<topic-id>">→ חזרה לנושא: <topic title></a>`.

### Check after every change

1. Open `index.html` and see that the page appears (a blank page means a syntax error in `TOPICS`: look for a missing comma or quote).
2. Check the topic's card and count on the home page, and the new entry in the topic view.
3. For homework: open `index.html#homework` and check the new entry and the total.
4. Search for a word from the new description and see that the entry is found.
5. Open the new page and click its back link: it must return to the topic view, and the topic's breadcrumb must lead to its main topic.

## Repository layout

```
math11grade/
├── index.html                          all navigation: home page, topic lists (#<topic-id>), homework list (#homework) and search (#q=…); topic ids: curriculum, glossary, summer-work, basics, sequences, calculus, snake-method, composite-derivatives, geometry, trigonometry, circle-motion-basics, wheel-motion, analytic, units, bagrut-571
├── curriculum-5units-grade10-11.html   curriculum reference
├── glossary.html                       glossary of every term used on the site
├── summer-work-grade10-5units.pdf    summer assignment from the end of grade 10 (PDF)
├── summer-work-geometry-solutions.html  worked solutions to the summer-work geometry questions
├── img/summer-geometry/              figures for the geometry solutions page
├── summer-work-calculus-solutions.html  worked solutions to the summer-work calculus questions
├── img/summer-calculus/              graphs for the calculus solutions page
├── basics-NN-<name>.html               basic material (01 presentation and 02 worksheet: laws of exponents and roots)
├── equations-NN-<name>.html            equations, listed in the basics topic as items 03–04 (01 explanation: quadratic equations with denominators, common denominator and factoring, 6 problem types; 02 practice: 40 equations with folding solutions)
├── sequences-NN-<name>.html            sequences topic, pages 00–09
├── calculus-NN-<name>.html               differential calculus (01 question deck: 14 investigation questions, no solutions; 02 explanation: derivatives of rational functions; 03 lesson-1 worksheet: quotient-rule recipe, 3 warm-up polynomials and 7 functions with a quadratic denominator, numerator and denominator both factorable with integer roots, derivative and the points where it is zero (no type), table of points; 04 lesson-2 worksheet: the same 10 functions, extrema and their type with a sign table; 09 answers only for the lesson-1 worksheet (one table: function, reduced derivative, points where it is zero); 10 answers only for the lesson-2 worksheet (function, reduced derivative, points and their type); the full worked solutions of lessons 1 and 2 are random-name pages linked only from tests.html; 05 printable worksheet with all 14 functions of the question deck, derivative and extrema, writing lines and a sign table; 06 explanation: the snake method for describing and sketching a polynomial (ends by the leading term, roots of the derivative and their multiplicity, the sign snake, 4 worked examples, interactive lab); 07 class presentation with simulations: ends by degree parity and sign, simple vs double roots, building the snake, derivative graph above the polynomial graph, root-multiplicity lab; 11 individual worksheet: 30 multiple-choice questions on the snake method with sketches and an answer grid (full solutions are a random-name page linked only from tests.html); 12 answers only for worksheet 11; 13 lesson presentation following the 06 explanation page, worked examples built step by step on the board)
├── snake-method-NN-film-<style>.html     snake method films, one page per film for presenting in class (video, chapters that jump to a scene); the videos are calculus-14/15/16-snake-method-<style>.mp4
├── lesson-contents-YYYY-MM-DD.html     lesson contents: one page per lesson, named by the lesson date (in the index, `no` is the date D.M and the title starts with "שיעור D.M.YYYY"), listed oldest first (what is taught, key formulas, an example, links to the matching site documents); not lesson plans. 2026-12-06: equations with a quadratic denominator, problems with degree 1–2 functions, function and derivative; 2026-12-07: composite derivatives with a polynomial-derivative reminder (7.12.2026)
├── composite-derivatives-NN-<name>.html  derivatives of composite functions (01 rules; 02 25 derivative-only exercises without trigonometric functions grouped by formula, questions only; 03 their detailed solutions with an answers table; 04 exercises with sin, cos and tan; 05 their detailed solutions)
├── geometry-NN-<name>.html              Euclidean geometry (01 loci & triangle centers, 02 circle, 03 similarity)
├── trigonometry-NN-<name>.html          trigonometric functions — topic order: 00 unit circle, 08 sin/cos/tan as functions and their graphs, 06 radians and the table of special angles, 09 presentation: the known angles on the unit circle; circle-motion-basics topic: 01 polar coordinates & the wheel, 02 linear vs wheel, 03 wheel exercises, 04 linear-vs-wheel exercises, 05 wheel homework, 07 moving-wheel exercises
├── wheel-motion-NN-<name>.html          motion on a wheel and the rolling wheel (00 theory, 01 simulator, 02 substitution, 03 center velocity, 04 angular velocity, 05 rolling wheel, 06 cart speed, 07 cart speed exercises, 08 combined, 09 height to angle, 10 formula sheet, 11 data table, 12 review, 13 and 14 homework with answer templates)
├── analytic-NN-<name>.html              analytic geometry: equations of curves (00 overview, 01 line, 02 circle, 03 parabola, 04 ellipse, 05 hyperbola); figures drawn in SVG by a small inline script, with interactive labs
├── units-NN-<name>.html                 units and motion equations (00 overview, 01 quantities, 02 conversion, 03 motion equations, 04 solving with units, 05 workbook, 06 circular motion, 07 force to distance, 08 pool filling, 09 equations sheet, 10 simulators, 11 pool simulators)
├── polynomial-functions-NN-<name>.html  polynomial functions (00 explanation: what a polynomial is, higher degrees, question types; 01 degrees 1–2: 7 real examples, 21 questions with full solutions; 02 degree 3 and above: 4 real examples, 12 questions; 03 ideas bank: 11 activities with suggested questions; 04 film page for the degree 1–2 questions; 05 film page for the T-shirt example with substitution checks, each video in the matching .mp4; 06 class presentation following the T-shirt film; 07 multiple-choice worksheet on the T-shirt example and 08 its answers)
├── polynomial-lessons-NN-<name>.html    lessons on polynomial functions, one example per lesson (01–03 taxi: presentation, worksheet, full solutions; 04–06 the derivative in the taxi and shirts examples; 07–09 the ball throw with the derivative as speed; each of these a presentation, worksheet and full solutions; 10 a presentation on gravity and a falling ball, taught before the ball throw; 11–13 the fountain, the jet height by distance, with the derivative as the slope; 14–16 ticket revenue by price, with the derivative as what one more shekel adds; 17–19 the derivative of a degree-2 polynomial, built on the examples). On the home page the main topic "שיעורים על פולינומים" (GROUPS id polynomials) holds polynomial-functions and every poly-lesson-* topic
├── font-size.js                       text-size control shown on every page
├── README.md
└── LICENSE                             CC0 1.0 Universal
```

Every page is a single self-contained HTML file: styles are inline, there is no JavaScript framework, and the only external resource is Google Fonts (Frank Ruhl Libre, Assistant, JetBrains Mono). Pages support light and dark mode automatically. The one shared file is `font-size.js`, which adds a text-size control (א− / 100% / א+, from 85% to 200%) to the bottom corner of every page; the chosen size is remembered across pages and visits in the same browser.

## Adding a new page

1. **Name the file** `<topic>-NN-<short-name>.html`, where `NN` is the page's order within its topic (`00` for an overview page).
2. **Copy the layout** of an existing study page (for example `composite-derivatives-01-rules.html`) so the design stays consistent: same `:root` color tokens, fonts, `section.ch` blocks, `ol.exercises` with `<details>` solutions, and the back link to `index.html`.
3. **Write math** in LaTeX inside `<span class="m">\( … \)</span>`, for example `<span class="m">\(S_{n} = \dfrac{n(a_{1} + a_{n})}{2}\)</span>`. The span keeps the formula left-to-right inside the Hebrew text, and [KaTeX](https://katex.org) typesets it in the browser. Copy the KaTeX block from the `<head>` of an existing page (stylesheet, two scripts and a short `<style>`). Use `\dfrac` for fractions in running text so they stay readable.
4. **Add the text-size control** by putting `<script src="font-size.js"></script>` just before `</head>`. Set the page's body text size in `px` on `body` and other sizes in `rem`/`em` so they all scale with it.
5. **Register the page in `index.html`**: add its entry to `TOPICS` and set its back link, following [Building and updating index.html](#building-and-updating-indexhtml).
6. **Write every solution with a detailed explanation**, following the rule above: the thinking, numbered steps, the answer and a check.
7. **Commit and push** to `main`.

## Answer keys and tests

Tests and homework answer keys are listed in `tests.html`, an internal page for the teacher that is **never linked from `index.html`**. Each test and each answer key gets a random file name (12 lowercase letters and digits, for example `7b4xhe7jvu33.html`), is reachable only from `tests.html`, and carries `<meta name="robots" content="noindex, nofollow">`. Homework pages themselves are published on the site without solutions. The lesson-opener joke bank (`1gslj2d2dt47.html`) is also a teacher page: listed only in `tests.html` under "כלים לשיעור", never in `index.html`. Topic plans and lesson plans for the teacher are kept outside this repository, in the private folder `math11grade-tests` next to it.

## License

The content is released under [CC0 1.0 Universal](LICENSE). It may be freely copied, adapted and used for teaching.

## Note

The division of topics between exam papers (שאלונים) and school years may change. Check against the current Ministry of Education curriculum.
