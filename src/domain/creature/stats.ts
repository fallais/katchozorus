export interface Stats {
  readonly hp: number;
  readonly attack: number;
  readonly defense: number;
  readonly speed: number;
  readonly stamina: number;
}

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 100;

export function computeStats(base: Stats, level: number): Stats {
  const scaled = (value: number, divisor: number): number => Math.floor((value * level) / divisor);
  return {
    hp: scaled(base.hp, 20) + level + 15,
    attack: scaled(base.attack, 40) + 5,
    defense: scaled(base.defense, 40) + 5,
    speed: scaled(base.speed, 40) + 5,
    stamina: scaled(base.stamina, 50) + 10,
  };
}
