// Post stages, in order of maturity. Weight rises with the stage so the
// order reads from the type itself; color is a second, redundant cue.
export const STAGES = ['idea', 'working', 'settled'] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_CLASS: Record<Stage, string> = {
  idea: 'font-normal text-olive',
  working: 'font-semibold text-petrol-teal',
  settled: 'font-extrabold text-vangogh-navy',
};
