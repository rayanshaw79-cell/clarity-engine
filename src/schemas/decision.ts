import { z } from "zod";

export const DecisionSchema = z.object({
    options: z.array(z.object({
        id: z.string(),
        title: z.string().describe("A distinct strategic career path (e.g., 'Bootstrap SaaS', 'Enterprise AI Lead')"),
        description: z.string().describe("Brief description of what this path looks like"),
        fit_score: z.number().min(0).max(100).describe("Alignment with the user's identity"),
        risk_profile: z.enum(["low", "medium", "high"]),
        time_horizon: z.string().describe("Expected time to significant traction (e.g., '6 months')"),
        tradeoffs: z.object({
            upside: z.string(),
            downside: z.string(),
        }),
    })).length(3).describe("Exactly three distinct career options"),
    dominant_constraint: z.string().describe("The primary limiting factor identified (e.g., 'Financial Runway', 'Time')"),
    recommendation: z.string().describe("The ID of the recommended option"),
    reasoning: z.string().describe("Why this recommendation wins over the others based on constraints"),
});

export type Decision = z.infer<typeof DecisionSchema>;
export type DecisionOption = Decision['options'][number];
