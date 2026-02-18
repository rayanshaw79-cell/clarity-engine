export type ResumeAnalysis = {
    matchScore: number;
    summary: string;
    missingKeywords: string[];
    weakSkills: string[];
    strongSkills: string[];
    gaps: {
        category: string;
        description: string;
        fix: string;
        impact: 'HIGH' | 'MEDIUM' | 'LOW';
    }[];
};
