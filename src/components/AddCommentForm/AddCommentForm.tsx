import { useActionState, useOptimistic, useState } from "react";
import style from "./AddCommentForm.module.css";

export interface Comment {
  id: string;
  text: string;
  pending?: boolean;
};

type FormState = {
  success?: boolean;
  error?: string;
} | null;

export const AddCommentForm = ({ comment, addCommentAction }: { comment: Comment[], addCommentAction: (comment: Comment) => Promise<void> }) => {
  const [inputValue, setInputValue] = useState('')
  const [state, formAction, isPending] = useActionState(handleSubmit, null);
  const [optimisticComment, addOptimisticComment] = useOptimistic<Comment[], Comment>(
    comment,
    (currentComment, newComment) => [
      ...currentComment,
      { ...newComment, pending: true }
    ]
  );

  async function handleSubmit(_: FormState, formData: FormData): Promise<FormState> {
    const text = formData.get('comment') as string;
    const savedText = text;
    if (!text) return null;

    const newComment = { id: crypto.randomUUID(), text: text };
    addOptimisticComment(newComment);
    setInputValue('');

    try {
      await addCommentAction(newComment);

      return { success: true };
    } catch (error) {
      setInputValue(savedText);

      return { error: "Не удалось отправить" };
    }

  };

  return (
    <>
      {optimisticComment.map((comment: Comment) => (
        <div
          key={comment?.id}
          style={{ opacity: comment?.pending ? 0.5 : 1 }}
          className={style.comment}
        >
          {comment?.text}
          {comment?.pending && <span className={style.pending}> Отправка...</span>}
        </div>
      ))}
      <form action={formAction} className={style.form}>
        <textarea
          name="comment"
          placeholder="Напишите комментарий"
          className={style.textarea}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className={style.button} disabled={isPending}>Отправить</button>
      </form>
      {state?.error && <p className={style.error}>{state.error}</p>}
    </>
  );
};