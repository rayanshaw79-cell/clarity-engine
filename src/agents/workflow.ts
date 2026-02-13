import { generateObject } from "ai";
import { model, MODEL_CONFIG } from "@/lib/ai";
import { WorkflowSchema } from "@/schemas/workflow";
import { WORKFLOW_SYSTEM_PROMPT, WORKFLOW_USER_PROMPT, PROMPT_VERSION } from "@/prompts/v1/workflow";
import { instrumentAgent } from "@/lib/logger";

export async function generateWorkflow(
    selectedOption: string,
    timeConstraints: string,
    currentSkills: string[],
    userId: string
) {
    const inputLength = selectedOption.length + timeConstraints.length;

    return instrumentAgent(
        'workflow',
        PROMPT_VERSION,
        inputLength,
        userId,
        () => generateObject({
            model: model,
            schema: WorkflowSchema,
            system: WORKFLOW_SYSTEM_PROMPT(selectedOption, timeConstraints, currentSkills),
            prompt: WORKFLOW_USER_PROMPT,
            ...MODEL_CONFIG,
        })
    );
}
