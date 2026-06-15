import {
  getAttachments,
  downloadAttachment,
  uploadAttachment
} from "../api/jiraApi";

export async function cloneAttachments(
  sourceIssueKey,
  targetIssueKey
) {
  try {

    console.log(
      `Cloning attachments from ${sourceIssueKey} to ${targetIssueKey}`
    );

    const attachments =
      await getAttachments(sourceIssueKey);

    console.log(
      "Attachments found:",
      attachments.length
    );

    for (const attachment of attachments) {

      console.log(
        `Processing attachment: ${attachment.filename}`
      );

      const fileContent =
        await downloadAttachment(
          attachment.id
        );

      console.log(
        `Downloaded: ${attachment.filename}`
      );

      const uploadResponse =
        await uploadAttachment(
          targetIssueKey,
          fileContent,
          attachment.filename
        );

      console.log(
        `Upload Status: ${uploadResponse.status}`
      );
    }

    console.log(
      "Attachment clone completed"
    );

  } catch (error) {

    console.error(
      "Attachment Clone Error:",
      error
    );
  }
}