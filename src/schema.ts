import { MessageSchema, PartSchema, z } from "genkit";
import { ToolRequestPartSchema, ToolResponsePartSchema } from "genkit/model";

export const RecipeInputSchema = z.object({
    ingredient: z.string().describe('Main ingredient or cuisine type'),
    dietaryRestrictions: z.string().optional().describe('Any dietary restrictions'),
});

export const RecipeSchema = z.object({
    title: z.string(),
    description: z.string(),
    prepTime: z.string(),
    cookTime: z.string(),
    servings: z.number(),
    ingredients: z.array(z.string()),
    instructions: z.array(z.string()),
    tips: z.array(z.string()).optional(),
});
export type Recipe = z.infer<typeof RecipeSchema>;

export const GenerateRequestSchema = z.object({
    system: z.array(PartSchema).optional(),
    messages: z.array(MessageSchema).optional(),
    prompt: z.array(PartSchema).optional(),
    resume: z
        .object({
            respond: z.array(ToolResponsePartSchema).optional(),
            restart: z.array(ToolRequestPartSchema).optional(),
        })
        .optional(),
});
export type GenerateRequest = z.infer<typeof GenerateRequestSchema>;
