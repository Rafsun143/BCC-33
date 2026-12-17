export type SampleDocument = {
  fileName: string;
  fileType: string;
  pageCount: number;
  text: string;
};

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    fileName: "thermodynamics-lecture-04.pdf",
    fileType: "pdf",
    pageCount: 12,
    text: `Lecture 4 — The First Law of Thermodynamics

The first law of thermodynamics is a statement of the conservation of energy. It states that energy can be transferred between a system and its surroundings as heat or work, but it can never be created or destroyed. Mathematically the first law is written as ΔU = Q − W, where ΔU is the change in internal energy, Q is the heat added to the system and W is the work done by the system.

Internal energy is the total kinetic and potential energy of the molecules in the system. For an ideal gas the internal energy depends only on temperature, so an isothermal expansion of an ideal gas has ΔU = 0 and therefore Q = W. In an adiabatic process no heat is exchanged with the surroundings, so Q = 0 and ΔU = −W.

Enthalpy is defined as H = U + PV. At constant pressure the heat exchanged equals the change in enthalpy, Q_p = ΔH. This is why chemists tabulate enthalpy changes for reactions at standard pressure.

Heat capacity is the amount of heat required to raise the temperature of a substance by one degree. The molar heat capacity at constant volume is C_v = (3/2)R for a monatomic ideal gas, and the molar heat capacity at constant pressure is C_p = C_v + R. The ratio γ = C_p/C_v equals 5/3 for a monatomic gas and 7/5 for a diatomic gas.

Common student mistakes: forgetting the sign convention for work, assuming that heat is a property of a system, and using C_p where C_v is required. Always draw the system boundary first and label the direction of heat and work.

Summary: energy is conserved; ΔU = Q − W; enthalpy simplifies constant pressure calculations; heat capacity links heat to temperature change.`,
  },
  {
    fileName: "statistics-week-03-slides.pptx",
    fileType: "pptx",
    pageCount: 24,
    text: `Week 3 — Descriptive Statistics

Slide 1: Why statistics matters
Statistics helps us summarise large amounts of data and make decisions under uncertainty. In science we use statistics to decide whether an observed difference is real or just random variation.

Slide 2: Mean, median and mode
The mean is the sum of all values divided by the number of values. The median is the middle value when the data are ordered. The mode is the most frequently occurring value. The mean is sensitive to extreme values, while the median is resistant to them.

Slide 3: Measures of spread
The range is the difference between the largest and smallest values. The variance is the average of the squared deviations from the mean. The standard deviation is the square root of the variance and has the same unit as the data.

Slide 4: Reading a histogram
A histogram groups data into bins. A symmetric histogram suggests a normal distribution. A histogram with a long tail to the right is positively skewed, and in that case the median is a better measure of centre than the mean.

Slide 5: Correlation is not causation
A correlation coefficient close to +1 or −1 indicates a strong linear relationship. However, correlation alone does not prove that one variable causes the other. A hidden third variable may explain both.

Slide 6: Worked example
A student measured the length of 20 leaves and found a mean of 7.4 cm with a standard deviation of 0.8 cm. Approximately 68% of the leaves lie between 6.6 cm and 8.2 cm if the data are normally distributed.

Slide 7: Summary
Always report a measure of centre and a measure of spread together. Choose the median for skewed data and the mean for symmetric data.`,
  },
  {
    fileName: "circuits-lab-manual.txt",
    fileType: "txt",
    pageCount: 6,
    text: `Virtual Lab Manual — DC Circuits

Aim: to verify Ohm's law and to compare series and parallel resistor networks.

Apparatus: regulated DC supply, two resistance boxes, digital ammeter, digital voltmeter, connecting wires, knife switch.

Theory: Ohm's law states that V = IR at constant temperature. In a series circuit the current is the same through every component and the equivalent resistance is R1 + R2. In a parallel circuit the voltage across each branch is the same and the equivalent resistance is (R1 x R2)/(R1 + R2).

Procedure: 1. Connect the ammeter in series and the voltmeter in parallel with the resistor under test. 2. Set the supply to 2 V and record the current. 3. Increase the voltage in steps of 2 V up to 10 V and record the current each time. 4. Plot V against I; the gradient gives the resistance. 5. Repeat with the parallel combination.

Precautions: open the switch before changing the circuit, do not exceed 12 V, and allow resistors to cool between readings.

Expected result: a straight line through the origin on the V–I graph, confirming that the conductor is ohmic.`,
  },
];
