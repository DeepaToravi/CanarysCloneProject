import { getIssue, createIssue } from "../api/jiraApi";
import { cloneComments } from "./commentCloneService";
import { cloneAttachments } from "./attachmentCloneService";

export async function cloneIssue(issueKey, targetProjectKey) {
  try {
    console.log("Getting source issue...");

    const sourceIssue = await getIssue(issueKey);

    if (!sourceIssue) {
      throw new Error("Source issue not found");
    }

    const fields = {
      project: {
        key: targetProjectKey
      },
      summary: sourceIssue.fields.summary,
      issuetype: {
        name: sourceIssue.fields.issuetype.name
      }
    };

    // Copy description if available
    if (sourceIssue.fields.description) {
      fields.description = sourceIssue.fields.description;
    }

    console.log("Creating issue...");

    const newIssue = await createIssue(fields);

    console.log("Created:", newIssue);

    // Clone comments
  
console.log("Starting comment clone...");

await cloneComments(
    issueKey,
    newIssue.key
);

console.log("Comment clone completed");

    // Clone attachments (currently placeholder)
    await cloneAttachments(
      issueKey,
      newIssue.key
    );

    return {
      success: true,
      sourceIssue: issueKey,
      clonedIssue: newIssue.key
    };

  } catch (error) {
    console.error("Clone Issue Error:", error);

    return {
      success: false,
      error: error.message
    };
  }
}