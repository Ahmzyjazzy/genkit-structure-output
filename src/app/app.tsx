"use client";

import React, { useState } from "react";

import { post } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Recipe } from "@/schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import CodeBlock from "@/components/code-block";
import { Code } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function StructuredOutputApp({ endpoint }: { endpoint: string }) {
    const [ingredient, setIngredient] = useState<string>("avocado");
    const [dietaryRestrictions, setDietaryRestrictions] = useState<string>("vegetarian");
    const [recipe, setRecipe] = useState<Partial<Recipe | null>>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [viewSource, setViewSource] = useState(false);

    const PulseDot = () => {
        return (
            isLoading && (
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 opacity-75"></span>
                </span>
            )
        );
    };

    const generateRecipe = async () => {
        setIsLoading(true);
        const stream = post<
            { ingredient: string; dietaryRestrictions?: string },
            { output: Partial<Recipe> }
        >(endpoint, {
            ingredient,
            dietaryRestrictions,
        });
        for await (const chunk of stream) {
            if (chunk.message) setRecipe(chunk.message.output);
        }
        setIsLoading(false);
    };

    const resetForm = () => {
        setRecipe(null);
        setIngredient("avocado"); // reset with default instead of empty
        setDietaryRestrictions("none"); // always valid option
    };

    return (
        <div className="relative container h-full w-full mx-auto p-4 max-w-screen-sm">
            <ScrollArea className="flex-1 p-4 pt-6 overflow-y-auto">
                {viewSource ? (
                    <>
                        <h1 className="text-right text-xl font-semibold p-2">
                            Raw Response
                        </h1>
                        <CodeBlock source={JSON.stringify(recipe, null, 2)} />
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl text-center font-bold mb-4">
                            Recipe Generator
                        </h1>
                        {!recipe ? (
                            <div className="flex flex-col gap-4 mx-auto">
                                {/* Ingredient input */}
                                <div className="flex flex-col">
                                    <Label htmlFor="ingredient" className="text-lg mb-2 text-gray-900">
                                        Main Ingredient
                                    </Label>
                                    <Input
                                        id="ingredient"
                                        className="border-gray-700 rounded-md shadow-sm focus:ring-sky-500 focus:border-sky-500"
                                        value={ingredient}
                                        onChange={(e) => setIngredient(e.target.value)}
                                    />
                                </div>

                                {/* Dietary restrictions select */}
                                <div className="flex flex-col">
                                    <Label
                                        htmlFor="dietaryRestrictions"
                                        className="text-lg mb-2 text-gray-900"
                                    >
                                        Dietary Restrictions
                                    </Label>
                                    <select
                                        id="dietaryRestrictions"
                                        className="border-gray-700 rounded-md shadow-sm focus:ring-sky-500 focus:border-sky-500 px-2 py-2"
                                        value={dietaryRestrictions}
                                        onChange={(e) => setDietaryRestrictions(e.target.value)}
                                    >
                                        <option value="none">None</option>
                                        <option value="vegetarian">Vegetarian</option>
                                        <option value="vegan">Vegan</option>
                                        <option value="gluten-free">Gluten-Free</option>
                                        <option value="dairy-free">Dairy-Free</option>
                                        <option value="nut-free">Nut-Free</option>
                                        <option value="paleo">Paleo</option>
                                        <option value="keto">Keto</option>
                                        <option value="low-carb">Low-Carb</option>
                                        <option value="low-sugar">Low-Sugar</option>
                                        <option value="halal">Halal</option>
                                        <option value="kosher">Kosher</option>
                                    </select>
                                </div>

                                <Button
                                    variant="outline"
                                    className="bg-gray-800 hover:bg-gray-700 text-white hover:text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                    onClick={generateRecipe}
                                    disabled={isLoading || !ingredient}
                                >
                                    {isLoading ? "Generating..." : "Generate Recipe"}
                                </Button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                <div className="text-sm text-gray-400 italic">
                                    Ingredient: {ingredient}
                                    {dietaryRestrictions !== "none" &&
                                        ` | Restrictions: ${dietaryRestrictions}`}
                                </div>
                                <Button
                                    variant="outline"
                                    className="bg-gray-800 hover:bg-gray-700 text-white hover:text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                    onClick={resetForm}
                                >
                                    Reset
                                </Button>
                                <Card className="border-gray-700 rounded-lg shadow-md">
                                    <CardContent className="grid gap-4 p-4">
                                        {recipe && (
                                            <>
                                                <div className="grid grid-cols-1 gap-4">
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-purple-500">
                                                            Recipe Info
                                                        </h3>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <span className="font-semibold">Title:</span>{" "}
                                                            <span>{recipe.title || <PulseDot />}</span>
                                                            <span className="font-semibold">Description:</span>{" "}
                                                            <span>{recipe.description || <PulseDot />}</span>
                                                            <span className="font-semibold">Prep Time:</span>{" "}
                                                            <span>{recipe.prepTime || <PulseDot />}</span>
                                                            <span className="font-semibold">Cook Time:</span>{" "}
                                                            <span>{recipe.cookTime || <PulseDot />}</span>
                                                            <span className="font-semibold">Servings:</span>{" "}
                                                            <span>{recipe.servings || <PulseDot />}</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-purple-500">
                                                            Ingredients
                                                        </h3>
                                                        {recipe.ingredients ? (
                                                            <ul className="list-disc list-inside">
                                                                {recipe.ingredients.map((ingredient, index) => (
                                                                    <li key={index}>{ingredient}</li>
                                                                ))}
                                                            </ul>
                                                        ) : (
                                                            <PulseDot />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-purple-500">
                                                            Instructions
                                                        </h3>
                                                        {recipe.instructions ? (
                                                            <ol className="list-decimal list-inside">
                                                                {recipe.instructions.map((instruction, index) => (
                                                                    <li key={index}>{instruction}</li>
                                                                ))}
                                                            </ol>
                                                        ) : (
                                                            <PulseDot />
                                                        )}
                                                    </div>
                                                    {recipe.tips && recipe.tips.length > 0 && (
                                                        <div>
                                                            <h3 className="text-lg font-semibold text-purple-500">
                                                                Tips
                                                            </h3>
                                                            <ul className="list-disc list-inside">
                                                                {recipe.tips.map((tip, index) => (
                                                                    <li key={index}>{tip}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </>
                                        )}
                                        {!recipe && isLoading && (
                                            <div className="text-center text-gray-400">
                                                Generating recipe...
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                    </>
                )}
            </ScrollArea>
            <div className="absolute top-4 left-2">
                <Button
                    variant="outline"
                    size="icon"
                    title="View Raw Output"
                    onClick={() => setViewSource((cur) => !cur)}
                >
                    <Code />
                </Button>
            </div>
        </div>
    );
}
