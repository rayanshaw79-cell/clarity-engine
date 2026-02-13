import { generateObject } from "ai";
import { model, MODEL_CONFIG } from "@/lib/ai";
import { DecisionSchema } from "@/schemas/decision";
import { Identity } from "@/schemas/identity";
import { DECISION_SYSTEM_PROMPT, DECISION_USER_PROMPT, PROMPT_VERSION } from "@/prompts/v1/decision";
import { instrumentAgent } from "@/lib/logger";

export async function generateDecision(identity: Identity, constraints: string, userId: string) {
    const identityJson = JSON.stringify(identity);
    const inputLength = identityJson.length + constraints.length;

    return instrumentAgent(
        'decision',
        PROMPT_VERSION,
        inputLength,
        userId,
        () => generateObject({
            model: model,
            schema: DecisionSchema,
            system: DECISION_SYSTEM_PROMPT(identityJson, constraints),
            prompt: DECISION_USER_PROMPT,
            ...MODEL_CONFIG,
        })
    );
}
