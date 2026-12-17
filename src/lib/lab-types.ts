export type LabSubject = "physics" | "chemistry" | "electronics";

export type GraphSeries = {
  name: string;
  color: string;
  points: { x: number; y: number }[];
};

export type LabGraph = {
  title: string;
  xLabel: string;
  yLabel: string;
  series: GraphSeries[];
  markers?: { x: number; y: number; label: string }[];
};

export type LabCalc = { label: string; value: string; formula?: string };

export type LabUpdate = {
  columns: string[];
  readings: Record<string, string | number>[];
  graph?: LabGraph;
  calcs: LabCalc[];
  status: string;
  hint?: string;
};

export type LabApi = {
  update: (patch: Partial<LabUpdate>) => void;
};

export type LabDefinition = {
  slug: string;
  title: string;
  subject: LabSubject;
  level: string;
  durationMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  objective: string;
  theory: string[];
  apparatus: string[];
  procedure: { title: string; detail: string }[];
  formulas: { label: string; expression: string; note?: string }[];
  viva: { q: string; a: string }[];
  safety: string[];
  conclusion: string;
  accent: string;
  icon: string;
};
