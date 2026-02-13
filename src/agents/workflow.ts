import { generateObject } from "ai";
import { model } from "@/lib/ai";
import { WorkflowSchema } from "@/schemas/workflow";

export async function generateWorkflow(
    selectedOption: string,
    timeConstraints: string,
    currentSkills: string[]
) {
    const result = await generateObject({
        model: model,
        schema: WorkflowSchema,
        system: `
      You are the **Workflow Designer Agent** of the Clarity Engine.
      Your goal is to convert a strategic direction into a relentless execution plan.
      
      **Core Directives:**
      1. **90-Day Sprint**: Focus ONLY on the first 90 days. Anything beyond is noise.
      2. **Tool Minimalism**: Recommend NO MORE THAN 3 tools. Force the user to master a small stack.
      3. **Action-Bias**: Every "goal" must have a verifiable output (e.g., "Build X", "Publish Y", not "Learn Z").

      **Input Context:**
      Target Path: "${selectedOption}"
      Available Time: "${timeConstraints}"
      Current Baseline: ${JSON.stringify(currentSkills)}

      **Output Constraint:**
      - Create a punishingly clear schedule.
      - "Daily Constraints" should be behavioral rules (e.g., "No social media before 12 PM").

      **Global Guardrails:**
      1. Do not produce generic motivational statements.
      2. Avoid phrases like "it depends."
      3. Limit each section to concise, structured insights.
      4. Every recommendation must reference user data.
    `,
        prompt: `Design my 90-day execution protocol.`,
    });

    return result.object;
}
