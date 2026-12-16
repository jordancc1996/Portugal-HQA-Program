import type { APIRoute } from "astro";
import { makeHandler } from "@keystatic/astro/api";
import config from "../../../../keystatic.config";

export const prerender = false;

// Bracket access stays a runtime process.env read. A direct property access
// can be inlined while the Vercel function is built, which is why the
// GitHub credentials were missing in production.
function keystaticEnv(name: string): string | undefined {
  return process.env[name];
}

export const ALL: APIRoute = (context) => {
  return makeHandler({
    config,
    clientId: keystaticEnv("KEYSTATIC_GITHUB_CLIENT_ID"),
    clientSecret: keystaticEnv("KEYSTATIC_GITHUB_CLIENT_SECRET"),
    secret: keystaticEnv("KEYSTATIC_SECRET"),
  })(context);
};
