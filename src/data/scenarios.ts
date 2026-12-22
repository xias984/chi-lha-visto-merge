import type { GameState, ScenarioId, UpgradeId } from '../types';
import { STAGE_STARS, STAGE_XP, STUDIO, type UpgradeItem } from './studio';
import { PIAZZA } from './piazza';

export interface Scenario {
  title: string;
  items: UpgradeItem[];
  /** Ricompense per il 1°, 2° e 3° stadio */
  stars: number[];
  xp: number[];
}

/** Le chiavi coincidono con i campi di GameState che contengono gli stadi. */
export const SCENARIOS: Record<ScenarioId, Scenario> = {
  studio: { title: 'Studio 3', items: STUDIO, stars: STAGE_STARS, xp: STAGE_XP },
  piazza: { title: 'Piazza di Sera', items: PIAZZA, stars: STAGE_STARS, xp: [30, 55, 90] },
};
export const SCENARIO_IDS: ScenarioId[] = ['studio', 'piazza'];

type Levels = Pick<GameState, ScenarioId>;

export const stageOf = (s: Levels, scenario: ScenarioId, id: UpgradeId): number =>
  (s[scenario] as Partial<Record<UpgradeId, number>>)[id] ?? 0;
export const scenarioTotal = (s: Levels, scenario: ScenarioId): number =>
  SCENARIOS[scenario].items.reduce((sum, i) => sum + stageOf(s, scenario, i.id), 0);
export const scenarioMax = (scenario: ScenarioId): number =>
  SCENARIOS[scenario].items.reduce((sum, i) => sum + i.stages.length, 0);

/** Piazza di Sera si apre quando Studio 3 è completo: si ricava dai livelli, quindi vale anche per i vecchi salvataggi. */
export const isUnlocked = (s: Levels, scenario: ScenarioId): boolean =>
  scenario === 'studio' || scenarioTotal(s, 'studio') >= scenarioMax('studio');
/** C'è almeno un potenziamento acquistabile? */
export const canUpgrade = (s: Levels & Pick<GameState, 'coins'>): boolean =>
  SCENARIO_IDS.some((sc) => isUnlocked(s, sc) && SCENARIOS[sc].items.some((i) => {
    const next = i.stages[stageOf(s, sc, i.id)];
    return next !== undefined && next.cost <= s.coins;
  }));
