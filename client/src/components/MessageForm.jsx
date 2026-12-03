import { useState } from "react";

export default function MessageForm({ chat, setChat }) {
  const [errors, setErrors] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();

    const res = await fetch("/api/v1/messages", {
      credentials: "include",
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        ...Object.fromEntries(new FormData(e.currentTarget)),
        chatId: Number(chat?.id),
      }),
    });

    if (res.ok) {
      const message = await res.json();
      setChat({ ...chat, messages: [...chat.messages, message] });
    } else {
      setErrors((await res.json()).errors ?? "Send message failed.");
    }
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <textarea name="text" id="text" width="40" height="5"></textarea>
        <button type="submit">Send</button>
      </form>
      {errors && (
        <ul>
          {errors.map((err) => (
            <li key={crypto.randomUUID()}>{err.msg}</li>
          ))}
        </ul>
      )}
    </>
  );
}
