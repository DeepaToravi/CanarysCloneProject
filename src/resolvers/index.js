import Resolver from "@forge/resolver";
import { cloneIssue } from "../services/cloneService";

const resolver = new Resolver();

resolver.define("cloneIssue", async (req) => {
  console.log("Received payload:", req.payload);

  const { issueKey, targetProject } = req.payload;

  return await cloneIssue(issueKey, targetProject);
});

export const handler = resolver.getDefinitions();