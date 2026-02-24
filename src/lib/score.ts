import { Identity } from '@/schemas/identity';

interface DecisionOption {
    id: string;
    fit_score: number;
    [key: string]: unknown;
}

interface ScoreBreakdown {
    total: number;
    skillDepth: number;
    pathAlignment: number;
    strategicClarity: number;
}

/**
 * Computes a 0-100 Potential Score from the identity analysis and selected career path.
 *
 * Formula components:
 * - Skill Depth (0-40):     dominant skills count (max 5) → up to 40 pts
 * - Path Alignment (0-40):  fit_score from the selected decision option
 * - Strategic Clarity (0-20): penalised by gaps count, boosted by patterns count
 */
export function computePotentialScore(
    identity: Identity,
    selectedOption?: DecisionOption | null
): ScoreBreakdown {
    const dominantCount = Math.min(identity.skills.dominant.length, 5);
    const gapsCount = identity.skills.gaps.length;
    const patternsCount = Math.min(identity.patterns.length, 5);
    const blindspotsCount = identity.blindspots.length;

    // Skill Depth: 8pts per dominant skill (max 40)
    const skillDepth = Math.round(dominantCount * 8);

    // Path Alignment: derived from AI fit_score (0-100 → 0-40)
    const fitScore = selectedOption?.fit_score ?? 60;
    const pathAlignment = Math.round((fitScore / 100) * 40);

    // Strategic Clarity: patterns boost, gaps & blindspots penalise (max 20)
    const clarityRaw = patternsCount * 5 - gapsCount * 3 - blindspotsCount * 2;
    const strategicClarity = Math.max(0, Math.min(20, clarityRaw));

    const total = Math.max(0, Math.min(100, skillDepth + pathAlignment + strategicClarity));

    return { total, skillDepth, pathAlignment, strategicClarity };
}

export function getScoreLabel(score: number): string {
    if (score >= 80) return 'High Potential';
    if (score >= 60) return 'Moderate Potential';
    if (score >= 40) return 'Developing';
    return 'Early Stage';
}

export function getScoreColor(score: number): string {
    if (score >= 80) return '#22c55e'; // green-500
    if (score >= 60) return '#f59e0b'; // amber-500
    if (score >= 40) return '#f97316'; // orange-500
    return '#ef4444'; // red-500
}
