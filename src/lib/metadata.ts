import { Metadata } from "next";

export function demoMetadata(): () => Promise<Metadata> {
    const demo = {
        id: "structured-output",
        name: "Structured Output",
        description:
            "A recipe generator that utilizes Genkit's structured output with incremental streaming.",
        tags: ["structured-output"],
        added: "2025-10-03",
        complexity: 1,
        files: [
            {
                name: "api/route.ts",
                combine: ["@/common/genkit.ts", "api/route.ts"],
            },
            "schema.ts",
        ],
    }

    return async function () {
        if (!demo) return {};
        return {
            title: demo.name,
            description: demo.description,
            openGraph: {
                images: [
                    `${process.env.SITE_ORIGIN || "http://localhost:3000"}/api/og?title=${demo.name
                    }`,
                ],
                description: demo.description,
                title: `Genkit - ${demo.name}`,
            },
        };
    };
}