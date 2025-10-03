import App from "./app";
import { demoMetadata } from "@/lib/metadata";

export const generateMetadata = demoMetadata();

export default async function Page() {
  return <App endpoint="/api/structured-output" />;
}