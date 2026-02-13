import { generateObject } from "ai";
import { model, MODEL_CONFIG } from "@/lib/ai";
import { IdentitySchema } from "@/schemas/identity";
import { IDENTITY_SYSTEM_PROMPT, IDENTITY_USER_PROMPT, PROMPT_VERSION } from "@/prompts/v1/identity";
import { instrumentAgent } from "@/lib/logger";

export async function analyzeIdentity(profileText: string, userId: string) {
    return instrumentAgent(
        'identity',
        PROMPT_VERSION,
        profileText.length,
        userId,
        () => generateObject({
            model: model,
            schema: IdentitySchema,
            system: IDENTITY_SYSTEM_PROMPT,
            prompt: IDENTITY_USER_PROMPT(profileText),
            ...MODEL_CONFIG,
        })
    );
}
