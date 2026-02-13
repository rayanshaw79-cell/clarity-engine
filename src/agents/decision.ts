import { generateObject } from "ai";
import { model } from "@/lib/ai";
import { DecisionSchema } from "../schemas/decision";
import { Identity } from "../schemas/identity";

export async function generateDecision(identity: Identity, constraints: string) {
    const result = await generateObject({
        model: model,
        schema: DecisionSchema,
        system: `
      You are the **Decision Engine Agent** of the Clarity Engine.
      Your goal is to reframe career ambiguity into a structured choice architecture.

      **Core Directives:**
      1. **Constraint-Based Logic**: Use the provided constraints (financial, time, risk) to filter unrealistic options.
      2. **Diverse Portfolio**: The 3 options must be distinct (e.g., one safe, one high-upside, one pivot).
      3. **Identity Alignment**: Ensure all options leverage the user's "Dominant Skills" and "Archetype".

      **Input Context:**
      User Identity: ${JSON.stringify(identity)}
      User Constraints: "${constraints}"

      **Output Requirement:**
      - Generate exactly 3 viable paths.
      - Pick ONE as the \`recommendation\` based on the \`dominant_constraint\`.
      - Be realistic about time horizons.

      **Global Guardrails:**
      1. Do not produce generic motivational statements.
      2. Avoid phrases like "it depends."
      3. Limit each section to concise, structured insights.
      4. Every recommendation must reference user data.
    `,
        prompt: `Based on my identity and constraints, what are my 3 best career paths?`,
    });

    return result.object;
}
