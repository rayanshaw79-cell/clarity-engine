import { z } from "zod";

export const WorkflowSchema = z.object({
    time_period_months: z.number().int().min(1).max(12).describe("The total number of months in the execution plan"),
    plan: z.array(z.object({
        month: z.number().int().min(1).max(12),
        theme: z.string().describe("The primary focus of this month (e.g., 'Skill Acquisition')"),
        goal: z.string().describe("Measurable outcome for the month"),
        action_items: z.array(z.string()).describe("3-5 high-impact actions"),
    })).describe("Monthly sprint plan — one entry per month for the full time period"),
    weekly_routine: z.object({
        monday: z.array(z.string()),
        tuesday: z.array(z.string()),
        wednesday: z.array(z.string()),
        thursday: z.array(z.string()),
        friday: z.array(z.string()),
        weekend: z.array(z.string()),
    }).describe("A sample weekly schedule optimized for the user's constraints"),
    daily_constraints: z.array(z.string()).describe("Non-negotiable daily rules to prevent burnout or distraction"),
    tool_stack: z.array(z.string()).max(3).describe("Strictly limited to 3 essential AI/productivity tools"),
});

export type Workflow = z.infer<typeof WorkflowSchema>;
