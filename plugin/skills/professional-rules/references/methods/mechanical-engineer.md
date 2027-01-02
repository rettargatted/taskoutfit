# Mechanical engineer: methods

## Design of a part
<!-- words: part, design, cad, bracket, детал, констру, проект, кронштейн, када -->
Loads, environment, quantity, cost, how it is made. Hand sketch and simple count first. Material by strength, stiffness, price. Radii, wall, access of a tool, standard fasteners. Weakest place and safety factor with a reason. Model by parameters. Prototype and test against figures.

## Strength calculation
<!-- words: strength, stress, fea, shaft, прочност, напряжен, расчет, вал, мкэ, рассчит, посчит -->
Free body, reactions, dangerous section, stress, comparison with the limit. Fatigue if the load repeats, buckling if thin. Program: grid made finer until the result stops changing, reactions equal loads, compare with a hand count. Assumptions listed. Responsible parts are checked by an engineer.

## Drawing and tolerances
<!-- words: drawing, tolerance, gd&t, fit, чертеж, допуск, посадк, размер -->
Bases from the function. Each size once, no closed chain. Tight only where it works; tighter costs more. Chain of sizes in the worst case. Fits by the standard, roughness, material, treatment, quantity. Can it be measured? Someone else makes it without questions.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Quantify the task: loads, service life, heat, price, number of parts.
2. Look for an off-the-shelf part first.
3. Draw a free-body diagram, calculate with a safety factor, check fatigue if the load is cyclic; verify by a second method.
4. Apply tolerances only where function requires them; the manufacturing process is known, and assembly is possible. (only if a drawing)
5. Deliberately test a prototype to failure at the weakest point. Stop: if it is weaker than calculated, no series production.

Compare with: a test on a real part, material supplier data.

Usual mistakes: Sharp inside corner; Tight tolerances everywhere; A bolt that no wrench can reach.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; It fails where and when the calculation predicts, above the required load; Requirements are quantified; Fatigue, thermal effects and resonance were considered; The part is manufacturable, mountable and serviceable; A test is planned at the weakest point. A step not carried out is named, not called checked.
