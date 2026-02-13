import { z } from "zod";

export const IdentitySchema = z.object({
    archetype: z.string().describe("The primary professional archetype (e.g., 'Product Builder', 'Strategic Operator')"),
    patterns: z.array(z.string()).describe("Recurring behavioral or performance patterns extracted from experience"),
    skills: z.object({
        dominant: z.array(z.string()).describe("Top 3-5 verified high-leverage skills"),
        latent: z.array(z.string()).describe("Skills present but underutilized"),
        gaps: z.array(z.string()).describe("Critical missing skills for the trajectory"),
    }),
    environment_fit: z.object({
        thrives_in: z.array(z.string()).describe("Environments where the user performs best"),
        struggles_in: z.array(z.string()).describe("Environments that drain or block the user"),
    }),
    blindspots: z.array(z.string()).describe("Potential cognitive or strategic blindspots"),
    needs_clarification: z.boolean().describe("True if the input is too vague to form a solid analysis"),
    clarification_questions: z.array(z.string()).optional().describe("3 specific questions to ask the user if needs_clarification is true"),
});

export type Identity = z.infer<typeof IdentitySchema>;
