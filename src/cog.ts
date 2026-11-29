export const MIN_COG_LEVEL = 1;
export const MAX_COG_LEVEL = 20;

export function getCogHealth(level: number) {
  if (level < MIN_COG_LEVEL || level > MAX_COG_LEVEL) {
    throw new RangeError("Cog level out of range");
  }

  // Cogs level 12 and above have 14 extra health. Prior to v3.0.0 (Sellbot
  // Task Force) cogs went up to level 12, with 12 having 200 health.
  if (level >= 12) {
    return (level + 1) * (level + 2) + 14;
  }
  return (level + 1) * (level + 2);
}
