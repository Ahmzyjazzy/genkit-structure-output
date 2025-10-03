import { ai } from "@/common/genkit";

import genkitEndpoint from "@/lib/genkit-endpoint";
import { RecipeInputSchema, RecipeSchema } from "@/schema";

export const POST = genkitEndpoint(
    { schema: RecipeInputSchema },
    (input) =>
        ai.generateStream({
            prompt: `Create a recipe with the following requirements:
      Main ingredient: ${input.ingredient}
      Dietary restrictions: ${input.dietaryRestrictions || 'none'}`,
            output: {
                schema: RecipeSchema,
            },
        })
);