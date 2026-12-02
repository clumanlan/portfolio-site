// Post stages, in order of maturity. Text weight rises with the stage so the
// order reads from the type itself; tag color is a second cue.
export const STAGES = ['idea', 'working', 'settled'] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_CLASS: Record<Stage, string> = {
  idea: 'font-normal',
  working: 'font-semibold',
  settled: 'font-extrabold',
};

// Tag chip tint per stage (30% of a palette color over paper, ink text on top).
export const STAGE_TAG_BG: Record<Stage, string> = {
  idea: 'bg-terracotta/30',
  working: 'bg-olive/30',
  settled: 'bg-vangogh-navy/30',
};
