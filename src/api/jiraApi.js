import api, { route } from "@forge/api";

export async function getIssue(issueKey) {
  const response = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue/${issueKey}`);

  return await response.json();
}

export async function createIssue(fields) {
  const response = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fields
      })
    });

  return await response.json();
}
export async function getComments(issueKey) {

  const response = await api
    .asApp()
    .requestJira(
      route`/rest/api/3/issue/${issueKey}/comment`
    );

  const data = await response.json();

  console.log("Comments API Response:", data);

  return data.comments || [];
}

export async function addComment(issueKey, body) {

  const response = await api
    .asApp()
    .requestJira(
      route`/rest/api/3/issue/${issueKey}/comment`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          body
        })
      }
    );

  console.log("Add Comment Status:", response.status);
}

export async function getAttachments(issueKey) {
  const issue = await getIssue(issueKey);

  return issue.fields.attachment || [];
}
export async function downloadAttachment(
  attachmentId
) {

  console.log(
    "Downloading attachment id:",
    attachmentId
  );

  const response = await api
    .asApp()
    .requestJira(
      route`/rest/api/3/attachment/content/${attachmentId}`
    );

  console.log(
    "Download Status:",
    response.status
  );

  return await response.arrayBuffer();
}

export async function uploadAttachment(
  issueKey,
  fileContent,
  fileName
) {

  const formData = new FormData();

  formData.append(
    "file",
    new Blob([fileContent]),
    fileName
  );

  const response = await api
    .asApp()
    .requestJira(
      route`/rest/api/3/issue/${issueKey}/attachments`,
      {
        method: "POST",
        headers: {
          "X-Atlassian-Token": "no-check"
        },
        body: formData
      }
    );

  return response;
}