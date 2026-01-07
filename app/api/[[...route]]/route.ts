import { Hono } from "hono";
import { handle } from "hono/vercel";
import { userWithMatches } from "./mock";

const omiaiApp = new Hono().get("/", (c) => {
    return c.json(userWithMatches);
})

const mainApp = new Hono().basePath("/api").route("/omiai", omiaiApp);
export type AppType = typeof mainApp;
export const GET = handle(mainApp);
export const POST = handle(mainApp);