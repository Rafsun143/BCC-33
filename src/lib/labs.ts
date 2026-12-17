import type { LabDefinition } from "@/lib/lab-types";

export const LABS: LabDefinition[] = [
  {
    slug: "ohms-law-circuit",
    title: "Ohm's Law & Circuit Builder",
    subject: "electronics",
    level: "1st year BSc / HSC",
    durationMinutes: 25,
    difficulty: "Beginner",
    accent: "cyan",
    icon: "⚡",
    summary:
      "Build a real series or parallel circuit, close the switch and measure how current, voltage and power respond when you change the supply voltage and resistor values.",
    objective:
      "Verify Ohm's law (V = IR) by measuring current for different applied voltages, and compare the equivalent resistance of series and parallel resistor networks.",
    theory: [
      "Ohm's law states that the current through a metallic conductor is directly proportional to the potential difference across it, provided the temperature stays constant: V = I R.",
      "In a series circuit the same current flows through every component, so the equivalent resistance is R_eq = R1 + R2 and the supply voltage divides between the resistors.",
      "In a parallel circuit every branch has the same voltage, so 1/R_eq = 1/R1 + 1/R2. The equivalent resistance is always smaller than the smallest resistor.",
      "Power dissipated in a resistor is P = VI = I²R = V²/R. This is the energy per second converted into heat.",
      "A graph of V against I for an ohmic conductor is a straight line through the origin whose gradient is the resistance R.",
    ],
    apparatus: [
      "Regulated DC power supply (0–12 V)",
      "Two resistance boxes (10–1000 Ω)",
      "Digital ammeter (0–2 A) and voltmeter (0–15 V)",
      "Connecting wires, knife switch, breadboard",
    ],
    procedure: [
      { title: "Choose the network", detail: "Select series or parallel and set R1 and R2 with the sliders." },
      { title: "Connect the meters", detail: "The ammeter is always in series with the load; the voltmeter is across the resistor you are measuring." },
      { title: "Close the switch", detail: "Press the knife switch to complete the circuit and watch the current animate." },
      { title: "Record a reading", detail: "Press Record reading to store V, R and I in the observation table." },
      { title: "Sweep the voltage", detail: "Use Auto-sweep to collect five readings from 2 V to 10 V for the V–I graph." },
      { title: "Compare with theory", detail: "Check that the gradient of the V–I graph equals R_eq within 5%." },
    ],
    formulas: [
      { label: "Ohm's law", expression: "V = I R", note: "V in volts, I in amperes, R in ohms" },
      { label: "Series resistance", expression: "R_eq = R1 + R2" },
      { label: "Parallel resistance", expression: "R_eq = (R1 × R2) / (R1 + R2)" },
      { label: "Power", expression: "P = V I = I² R" },
    ],
    viva: [
      { q: "Why is the ammeter connected in series and the voltmeter in parallel?", a: "An ammeter has a very small resistance, so it must carry the whole circuit current; a voltmeter has a very large resistance, so it must be connected across the component without disturbing the current." },
      { q: "Why does the equivalent resistance of a parallel combination always come out smaller than the smallest resistor?", a: "Adding a parallel branch gives the current an extra path, so the total current increases for the same voltage. Since R = V/I, a larger current means a smaller equivalent resistance." },
      { q: "What is the gradient of a V–I graph for an ohmic conductor?", a: "The gradient equals the resistance R. A straight line through the origin proves the conductor obeys Ohm's law at constant temperature." },
      { q: "Why does the resistance of a filament lamp increase as it gets hotter?", a: "In a metal, lattice ions vibrate more strongly at higher temperature, so electrons collide more often. More collisions mean more resistance." },
      { q: "State two sources of error in this experiment.", a: "Heating of the resistor changes its resistance, and the internal resistance of the ammeter/voltmeter introduces a small systematic error." },
    ],
    safety: [
      "Never exceed 12 V or 2 A on the supply.",
      "Open the switch before changing any resistor value.",
      "Resistors get hot — do not touch them during long runs.",
    ],
    conclusion:
      "The measured current is proportional to the applied voltage and inversely proportional to the resistance, confirming V = IR. The gradient of the V–I graph equals R_eq within experimental error, and the parallel network gives a smaller equivalent resistance than either resistor alone.",
  },
  {
    slug: "simple-pendulum",
    title: "Simple Pendulum — Measuring g",
    subject: "physics",
    level: "HSC / 1st year",
    durationMinutes: 30,
    difficulty: "Beginner",
    accent: "violet",
    icon: "🕰️",
    summary:
      "Swing a virtual pendulum on the Moon, Earth or Jupiter, measure its period for different lengths and calculate the acceleration due to gravity from the T²–L graph.",
    objective:
      "Determine the acceleration due to gravity g by measuring the period of a simple pendulum for several lengths and plotting T² against L.",
    theory: [
      "A simple pendulum is a point mass suspended by a light inextensible string. For small angular amplitudes its motion is simple harmonic.",
      "The restoring force is F = −mg sin θ ≈ −mgθ for small θ, which gives the period T = 2π√(L/g).",
      "Squaring gives T² = (4π²/g) L, so a graph of T² against L is a straight line through the origin with gradient 4π²/g.",
      "Hence g = 4π² / gradient. The period is independent of the mass of the bob and (for small angles) of the amplitude.",
      "For larger amplitudes the true period is slightly longer: T ≈ 2π√(L/g) [1 + θ₀²/16].",
    ],
    apparatus: [
      "Virtual pendulum with adjustable string length",
      "Stopwatch / photogate timer",
      "Protractor for amplitude",
      "Mass bobs of different materials",
    ],
    procedure: [
      { title: "Set the length", detail: "Choose a string length between 0.20 m and 2.00 m." },
      { title: "Choose the planet", detail: "Select Moon, Earth or Jupiter to change the local value of g." },
      { title: "Release the bob", detail: "Set a small amplitude (below 15°) and start the timer." },
      { title: "Measure the period", detail: "The timer records the time between successive passes through the lowest point." },
      { title: "Record and repeat", detail: "Record the reading, then repeat for at least five different lengths." },
      { title: "Plot T² vs L", detail: "The graph gradient gives g. Compare with the accepted value for the chosen planet." },
    ],
    formulas: [
      { label: "Period", expression: "T = 2π √(L / g)" },
      { label: "Linear form", expression: "T² = (4π² / g) L" },
      { label: "Gravity from gradient", expression: "g = 4π² / gradient" },
      { label: "Amplitude correction", expression: "T ≈ 2π√(L/g) [1 + θ₀²/16]" },
    ],
    viva: [
      { q: "Why must the amplitude be kept small?", a: "The formula T = 2π√(L/g) assumes sin θ ≈ θ. This is only true for small angles; at large amplitudes the period becomes slightly longer and the result is inaccurate." },
      { q: "Does the period depend on the mass of the bob?", a: "No. The mass cancels in the equation of motion because both the restoring force and the inertia are proportional to m." },
      { q: "Why do we plot T² against L instead of T against L?", a: "T against L is a square-root curve, which is hard to analyse. T² against L is a straight line, so the gradient can be measured accurately." },
      { q: "What is the gradient of the T²–L graph?", a: "4π²/g. Therefore g = 4π² divided by the gradient." },
      { q: "How would you reduce the error in measuring the period?", a: "Time 20 oscillations and divide by 20, use a photogate instead of a hand stopwatch, and keep the amplitude small." },
    ],
    safety: [
      "Keep the swing plane fixed so the bob does not describe a circle.",
      "Do not let the bob hit the bench — it can damage the string.",
    ],
    conclusion:
      "The period of the pendulum increases with the square root of its length. Plotting T² against L gives a straight line whose gradient 4π²/g yields a value of g that agrees with the accepted value for the chosen planet within a few percent.",
  },
  {
    slug: "refraction-snell",
    title: "Refraction & Snell's Law",
    subject: "physics",
    level: "HSC / 1st year",
    durationMinutes: 25,
    difficulty: "Intermediate",
    accent: "sky",
    icon: "🔆",
    summary:
      "Shine a laser at a glass block, change the angle of incidence and the two media, then verify Snell's law and find the refractive index from the sin i – sin r graph.",
    objective:
      "Verify Snell's law n₁ sin i = n₂ sin r and determine the refractive index of a medium from the gradient of a sin i against sin r graph.",
    theory: [
      "When light passes from one transparent medium to another its speed changes, so the ray bends. This bending is called refraction.",
      "Snell's law: n₁ sin i = n₂ sin r, where i is the angle of incidence and r the angle of refraction, both measured from the normal.",
      "The refractive index of a medium is n = c/v, the ratio of the speed of light in vacuum to the speed in the medium.",
      "If light travels from a denser to a rarer medium, sin r > sin i. When sin r would exceed 1, total internal reflection occurs. The critical angle satisfies sin C = n₂/n₁.",
      "A graph of sin i against sin r is a straight line through the origin with gradient n₂/n₁.",
    ],
    apparatus: [
      "Ray box / laser pointer",
      "Glass block, water tank, diamond prism",
      "Protractor and normal line",
      "White paper and pins",
    ],
    procedure: [
      { title: "Set the media", detail: "Choose the first and second medium (air, water, glass, diamond)." },
      { title: "Set the incidence angle", detail: "Drag the incidence slider from 0° to 85°." },
      { title: "Observe the ray", detail: "The refracted ray bends towards the normal when entering a denser medium." },
      { title: "Record sin i and sin r", detail: "Record the reading for the current angle." },
      { title: "Repeat", detail: "Take at least six readings spread over the range." },
      { title: "Plot the graph", detail: "The gradient of sin i against sin r gives n₂/n₁." },
    ],
    formulas: [
      { label: "Snell's law", expression: "n₁ sin i = n₂ sin r" },
      { label: "Refractive index", expression: "n = c / v" },
      { label: "Critical angle", expression: "sin C = n₂ / n₁" },
      { label: "Apparent depth", expression: "d_apparent = d_real / n" },
    ],
    viva: [
      { q: "Why does light bend when it enters glass?", a: "Light travels more slowly in glass than in air. The change in speed at the boundary changes the direction of the wavefronts, so the ray bends." },
      { q: "Why is the angle measured from the normal and not from the surface?", a: "Snell's law is derived from the geometry of wavefronts at the boundary, and the normal is the natural reference line perpendicular to that boundary." },
      { q: "What happens at the critical angle?", a: "The refracted ray travels along the boundary (r = 90°). Beyond the critical angle no light refracts out and total internal reflection occurs." },
      { q: "Why does a pool look shallower than it is?", a: "Light from the bottom refracts away from the normal on leaving the water, so the image appears closer to the surface. Apparent depth = real depth / n." },
      { q: "Which has the greater refractive index, diamond or water, and why does it matter?", a: "Diamond (2.42) is much greater than water (1.33). A high refractive index gives a small critical angle, which is why diamonds sparkle through total internal reflection." },
    ],
    safety: [
      "Never look directly into the laser beam.",
      "Keep the ray box away from the edge of the bench.",
    ],
    conclusion:
      "The measured angles obey n₁ sin i = n₂ sin r. The sin i against sin r graph is a straight line through the origin, and its gradient gives the relative refractive index of the two media.",
  },
  {
    slug: "acid-base-titration",
    title: "Acid–Base Titration",
    subject: "chemistry",
    level: "HSC / 1st year",
    durationMinutes: 35,
    difficulty: "Intermediate",
    accent: "emerald",
    icon: "🧪",
    summary:
      "Titrate an unknown acid against standard sodium hydroxide, watch the pH curve and the phenolphthalein colour change, then calculate the unknown concentration.",
    objective:
      "Determine the concentration of an unknown acid by titrating it against a standard 0.100 M NaOH solution and locating the equivalence point from the pH curve.",
    theory: [
      "Titration is a volumetric method in which a solution of known concentration (the titrant) is added to a solution of unknown concentration until the reaction is just complete.",
      "At the equivalence point the moles of acid equal the moles of base: C_a V_a = C_b V_b for a monoprotic acid.",
      "For a strong acid and strong base the pH at equivalence is 7. For a weak acid the salt hydrolyses and the equivalence pH is above 7.",
      "Phenolphthalein is colourless below pH 8.2 and pink above pH 10. Methyl orange is red below 3.1 and yellow above 4.4.",
      "The steep part of the pH curve marks the equivalence point. The concentration of the unknown acid is C_a = C_b V_eq / V_a.",
    ],
    apparatus: [
      "Burette (50 mL) with stand and clamp",
      "Conical flask, pipette (25 mL), white tile",
      "0.100 M NaOH standard solution",
      "Unknown acid, phenolphthalein indicator, pH meter",
    ],
    procedure: [
      { title: "Prepare the flask", detail: "Pipette 25.0 mL of the unknown acid into the conical flask and add 2 drops of phenolphthalein." },
      { title: "Fill the burette", detail: "Rinse the burette with NaOH, fill it and record the initial reading." },
      { title: "Add titrant", detail: "Use the slider or the drop button to add NaOH. Watch the pH meter and the flask colour." },
      { title: "Find the end point", detail: "Stop when a permanent pale pink colour appears — the first permanent colour change is the end point." },
      { title: "Record the titre", detail: "Record the final burette reading and compute the titre volume." },
      { title: "Calculate", detail: "Use C_a = C_b V_eq / V_a and check your answer against the true value." },
    ],
    formulas: [
      { label: "Mole balance", expression: "C_a V_a = C_b V_b" },
      { label: "Unknown concentration", expression: "C_a = (C_b × V_eq) / V_a" },
      { label: "pH of strong acid", expression: "pH = −log₁₀[H⁺]" },
      { label: "Henderson–Hasselbalch", expression: "pH = pKa + log([A⁻]/[HA])" },
    ],
    viva: [
      { q: "Why is the conical flask rinsed with distilled water but the burette with the titrant?", a: "Any water left in the burette would dilute the titrant and change its concentration. Water in the flask only changes the volume, not the number of moles of acid, so it does not affect the result." },
      { q: "Why is phenolphthalein a good indicator for a strong acid–strong base titration?", a: "Its colour change range (pH 8.2–10) lies inside the very steep part of the pH curve, so the end point is sharp and close to the equivalence point." },
      { q: "Why is the equivalence pH not exactly 7 for a weak acid?", a: "The salt formed (for example sodium acetate) hydrolyses to give a basic solution, so the equivalence pH is above 7." },
      { q: "Why should the last few drops be added slowly?", a: "Near the end point a single drop can change the pH by several units, so fast addition would overshoot the end point and give a large error." },
      { q: "How would you improve the accuracy of the titre?", a: "Repeat the titration until three titres agree within 0.10 mL and use the mean. Read the burette from the bottom of the meniscus at eye level." },
    ],
    safety: [
      "Wear goggles and gloves — NaOH is corrosive.",
      "Add acid to water, never water to concentrated acid.",
      "Rinse spills immediately with plenty of water.",
    ],
    conclusion:
      "The end point was reached at a sharp pH jump, and the titre volume gives the unknown acid concentration through C_a = C_b V_eq / V_a. The pH curve is flat before the end point, rises steeply at equivalence and levels off in excess base, exactly as theory predicts.",
  },
  {
    slug: "reaction-rate-kinetics",
    title: "Reaction Rate & Temperature",
    subject: "chemistry",
    level: "HSC / 1st year",
    durationMinutes: 30,
    difficulty: "Advanced",
    accent: "amber",
    icon: "⏱️",
    summary:
      "Measure how fast hydrogen gas is produced when magnesium reacts with hydrochloric acid, then see how temperature, concentration and a catalyst change the rate.",
    objective:
      "Investigate the effect of temperature, concentration and a catalyst on the rate of a chemical reaction, and estimate the activation energy from an Arrhenius plot.",
    theory: [
      "The rate of a reaction is the change in concentration of a reactant or product per unit time. Here it is measured as the volume of hydrogen gas collected per second.",
      "Collision theory: a reaction happens only when particles collide with energy greater than the activation energy Ea and with the correct orientation.",
      "Raising the temperature increases both the collision frequency and the fraction of molecules with energy above Ea, so the rate rises sharply.",
      "The Arrhenius equation k = A e^(−Ea/RT) becomes ln k = ln A − Ea/(R T), so a plot of ln k against 1/T has gradient −Ea/R.",
      "A catalyst provides an alternative pathway with a lower activation energy, so the rate increases without being used up.",
    ],
    apparatus: [
      "Gas syringe or inverted measuring cylinder",
      "Conical flask, thermometer, water bath",
      "Magnesium ribbon, 1.0 M HCl",
      "Manganese(IV) oxide catalyst, stopwatch",
    ],
    procedure: [
      { title: "Set the conditions", detail: "Choose the temperature, acid concentration and whether MnO₂ is present." },
      { title: "Start the reaction", detail: "Press Start and watch the gas syringe fill as hydrogen is produced." },
      { title: "Read the volume", detail: "Record the gas volume every 10 seconds for 60 seconds." },
      { title: "Repeat", detail: "Change one variable at a time — temperature is the easiest to study." },
      { title: "Calculate the rate", detail: "The initial rate is the gradient of the volume–time graph at t = 0." },
      { title: "Build the Arrhenius plot", detail: "Plot ln(rate) against 1/T; the gradient gives −Ea/R." },
    ],
    formulas: [
      { label: "Rate", expression: "rate = ΔV / Δt" },
      { label: "Arrhenius equation", expression: "k = A e^(−Ea / R T)" },
      { label: "Linear form", expression: "ln k = ln A − Ea / (R T)" },
      { label: "Activation energy", expression: "Ea = −gradient × R" },
    ],
    viva: [
      { q: "Why does the rate increase so much for a 10 °C rise?", a: "A 10 °C rise roughly doubles the fraction of molecules with energy above the activation energy, because the distribution of molecular energies shifts to higher values." },
      { q: "Why does the curve level off?", a: "The magnesium is used up, so the surface area available for reaction decreases and the rate falls until the reaction stops." },
      { q: "What is the gradient of the volume–time graph at t = 0?", a: "The initial rate of reaction, in cm³ s⁻¹. It is the steepest part of the curve." },
      { q: "How does a catalyst work?", a: "It provides an alternative reaction pathway with a lower activation energy, so more collisions are successful. The catalyst is not consumed." },
      { q: "What is the gradient of an ln k against 1/T graph?", a: "−Ea/R. Multiplying by −R gives the activation energy in joules per mole." },
    ],
    safety: [
      "Hydrogen is flammable — keep flames away.",
      "Wear goggles; hydrochloric acid is corrosive.",
      "Do not stopper the flask; gas pressure can build up.",
    ],
    conclusion:
      "The volume of hydrogen increases with time and the initial gradient gives the rate. Increasing the temperature, concentration or adding a catalyst all increase the rate, and the ln k against 1/T graph gives a straight line whose gradient yields the activation energy.",
  },
  {
    slug: "series-parallel-network",
    title: "Resistor Networks & Kirchhoff's Laws",
    subject: "electronics",
    level: "2nd year BSc",
    durationMinutes: 30,
    difficulty: "Advanced",
    accent: "rose",
    icon: "🔌",
    summary:
      "Analyse a two-loop network with three resistors, measure branch currents and verify Kirchhoff's current and voltage laws.",
    objective:
      "Verify Kirchhoff's current law (KCL) and voltage law (KVL) in a two-loop resistive network and compare measured branch currents with calculated values.",
    theory: [
      "Kirchhoff's current law: the algebraic sum of currents at a junction is zero, because charge cannot accumulate at a node.",
      "Kirchhoff's voltage law: the algebraic sum of potential differences around any closed loop is zero, because the electric field is conservative.",
      "For a two-loop network the branch currents are found by solving two simultaneous loop equations.",
      "Measured currents always differ slightly from calculated ones because of meter resistance and internal resistance of the supply.",
    ],
    apparatus: ["DC supply", "Three resistors R1, R2, R3", "Three ammeters", "Voltmeter", "Breadboard"],
    procedure: [
      { title: "Set resistor values", detail: "Adjust R1, R2 and R3 with the sliders." },
      { title: "Set the supply", detail: "Choose the EMF between 3 V and 12 V." },
      { title: "Close the switch", detail: "Currents appear in each branch of the network." },
      { title: "Record branch currents", detail: "Record I1, I2 and I3 for the current settings." },
      { title: "Check KCL", detail: "Confirm that I1 = I2 + I3 at the junction." },
      { title: "Check KVL", detail: "Confirm that the sum of IR drops in each loop equals the EMF." },
    ],
    formulas: [
      { label: "KCL", expression: "Σ I_in = Σ I_out" },
      { label: "KVL", expression: "Σ V = 0 around a closed loop" },
      { label: "Loop 1", expression: "E = I1 R1 + (I1 − I2) R3" },
      { label: "Loop 2", expression: "0 = I2 R2 − (I1 − I2) R3" },
    ],
    viva: [
      { q: "State Kirchhoff's current law.", a: "The algebraic sum of currents meeting at a junction is zero — the current entering equals the current leaving." },
      { q: "State Kirchhoff's voltage law.", a: "The algebraic sum of the potential differences around any closed loop is zero." },
      { q: "Why do the measured currents differ from the calculated ones?", a: "Real meters have internal resistance and the supply has internal resistance, so the actual circuit differs from the ideal model." },
      { q: "What is the equivalent resistance of R2 and R3 in parallel?", a: "(R2 × R3) / (R2 + R3). This combination is in series with R1." },
    ],
    safety: [
      "Keep the supply below 12 V.",
      "Open the switch before rewiring the breadboard.",
    ],
    conclusion:
      "The measured branch currents satisfy I1 = I2 + I3 at the junction and the IR drops around each loop sum to the applied EMF, verifying Kirchhoff's current and voltage laws.",
  },
];

export function getLab(slug: string): LabDefinition | undefined {
  return LABS.find((lab) => lab.slug === slug);
}

export const SUBJECT_LABEL: Record<string, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  electronics: "Electronics",
};

export const SUBJECT_ACCENT: Record<string, string> = {
  physics: "from-violet-500/30 to-sky-500/10 text-violet-200 border-violet-400/30",
  chemistry: "from-emerald-500/30 to-teal-500/10 text-emerald-200 border-emerald-400/30",
  electronics: "from-cyan-500/30 to-blue-500/10 text-cyan-200 border-cyan-400/30",
};
