import {
  getComments,
  addComment
} from "../api/jiraApi";


export async function cloneComments(sourceKey, targetKey) {

  console.log("Inside cloneComments");

  const comments = await getComments(sourceKey);

  console.log("Comments found:", comments.length);

  for (const comment of comments) {

    console.log("Adding comment:", comment.body);

    await addComment(
      targetKey,
      comment.body
    );
  }
}