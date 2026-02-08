import { useState } from "react";
import { AddCommentForm, type Comment } from "../AddCommentForm/AddCommentForm";

const addComments = async (comment: Comment) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (Math.random() > 0.3) throw new Error("Server error");
  return { ...comment, id: `server-${crypto.randomUUID()}` };
};

export const CommentsSection = () => {
  const [comment, setComment] = useState<Comment[]>([
    { id: '1', text: 'Initial comment' }
  ]);

  async function addCommentAction(newComment: Comment) {
    try {
      const savedComment = await addComments(newComment);

      setComment(prevComment => [...prevComment, savedComment]);
    } catch (error) {
      throw error;
    }
  };

  return (
    <div>
      <h1>Comments</h1>
      <AddCommentForm comment={comment} addCommentAction={addCommentAction} />
    </div>
  )
};