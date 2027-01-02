# Electronics engineer: methods

## Circuit
<!-- words: circuit, schematic, design, схем, плат, спроектир, питани -->
Requirements in numbers: voltages, currents, accuracy, temperature. Blocks, then power budget. Components by data sheet limits with spare (voltage of capacitors, power of resistors). Protection of inputs, decoupling by each chip. Simulate the critical. Check availability and a substitute.

## Board layout
<!-- words: pcb, layout, trace, gerber, плат, разводк, трассир, дорожк, гербер, развед, печатн -->
Connectors and hot parts first, then short loops of power and fast signals. Unbroken ground under them. Trace width by current, distance by voltage. Rules of the maker before the start. Test points, marks, holes. Rule check, print at 1:1, second person before ordering.

## Search for a fault
<!-- words: debug, fault, not working, measure, не работает, отлад, неисправн, греется, измер -->
Look and smell, short circuit with power off, then supply with a current limit. Voltages, clock, reset, signals, from the input to the output. Halve the circuit. Compare with a good one. Change one thing. Mains and large capacitors: isolate, discharge, only with training.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Supply, currents, environment, price; worst case, not typical.
2. Datasheet: limits, recommended schematic, errata.
3. Stop: insulation, fuse and protection checked before first power-up. (only if mains or lithium)
4. Schematic, power budget, heat; board: return path, decoupling near the pin, test points.
5. Limited current, power rails first, then parts one by one. (only if first power-up)
6. Supply, clock, reset, then signals with an oscilloscope. (only if a fault)

Compare with: measured values, limits in the datasheet.

Usual mistakes: Part chosen by typical values; Ground plane cut under a high-speed trace; Programming pins without a pad.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; Works at both voltage and temperature extremes; currents match the calculated values; Worst case was used, not the typical case; Limits are quoted from the datasheet; Current at first power-up is limited; Test points are built into the board. A step not carried out is named, not called checked.
