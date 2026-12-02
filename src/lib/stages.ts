// Post stages, in order of maturity. Text weight rises with the stage so the
// order reads from the type itself.
export const STAGES = ['idea', 'working', 'settled'] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_CLASS: Record<Stage, string> = {
  idea: 'font-normal',
  working: 'font-semibold',
  settled: 'font-extrabold',
};
