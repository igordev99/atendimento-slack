// deno-lint-ignore-file require-await
import { withRuntime } from "@deco/workers-runtime";
import { createStepFromTool, createTool, createWorkflow, } from "@deco/workers-runtime/mastra";
import { z } from "zod";
import slackEvents from "./routes/slack-events.ts";
const createMyTool = (_env) => createTool({
    id: "MY_TOOL",
    description: "Say hello",
    inputSchema: z.object({ name: z.string() }),
    outputSchema: z.object({ message: z.string() }),
    execute: async ({ context }) => ({
        message: `Hello, ${context.name}!`,
    }),
});
const createMyWorkflow = (env) => {
    const step = createStepFromTool(createMyTool(env));
    return createWorkflow({
        id: "MY_WORKFLOW",
        inputSchema: z.object({ name: z.string() }),
        outputSchema: z.object({ message: z.string() }),
    })
        .then(step)
        .commit();
};
const fallbackToView = (viewPath = "/") => (req, env) => {
    const LOCAL_URL = "http://localhost:4000";
    const url = new URL(req.url);
    const useDevServer = (req.headers.get("origin") || req.headers.get("host"))
        ?.includes("localhost");
    const request = new Request(useDevServer
        ? new URL(`${url.pathname}${url.search}`, LOCAL_URL)
        : new URL(viewPath, req.url), req);
    return useDevServer ? fetch(request) : env.ASSETS.fetch(request);
};
const customFetch = async (req, env) => {
    const url = new URL(req.url);
    if (url.pathname === "/slack/events") {
        return slackEvents(req);
    }
    return fallbackToView("/")(req, env);
};
const { Workflow, ...runtime } = withRuntime({
    workflows: [createMyWorkflow],
    tools: [createMyTool],
    fetch: customFetch,
});
export { Workflow };
export default runtime;
//# sourceMappingURL=main.js.map