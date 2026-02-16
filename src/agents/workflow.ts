import { generateObject } from "ai";
import { model, MODEL_CONFIG } from "@/lib/ai";
import { WorkflowSchema } from "@/schemas/workflow";
import { WORKFLOW_SYSTEM_PROMPT, WORKFLOW_USER_PROMPT, PROMPT_VERSION } from "@/prompts/v1/workflow";
import { instrumentAgent } from "@/lib/logger";

export type WorkflowInput = {
    selectedOption: string;
    timePeriodMonths: number;
    hoursPerWeek: number;
    monthlyBudget: number;
    currentSkills: string[];
};

export async function generateWorkflow(input: WorkflowInput, userId: string) {
    const inputLength = input.selectedOption.length + JSON.stringify(input).length;

    return instrumentAgent(
        'workflow',
        PROMPT_VERSION,
        inputLength,
        userId,
        () => generateObject({
            model: model,
            schema: WorkflowSchema,
            system: WORKFLOW_SYSTEM_PROMPT(
                input.selectedOption,
                input.timePeriodMonths,
                input.hoursPerWeek,
                input.monthlyBudget,
                input.currentSkills
            ),
            prompt: WORKFLOW_USER_PROMPT(input.timePeriodMonths),
            ...MODEL_CONFIG,
        })
    );
}
