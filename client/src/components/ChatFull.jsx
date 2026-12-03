import { useEffect, useState } from "react";
import { useParams } from "react-router";
import ChatSimple from "./ChatSimple";
import MessageList from "./MessageList";
import MessageForm from "./MessageForm";

export default function ChatFull() {
  const { id } = useParams();
  const [chat, setChat] = useState(null);

  useEffect(() => {
    fetch(`/api/v1/chats/${id}`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setChat(data));
  }, [id]);

  return (
    <div>
      <h1>
        <ChatSimple chat={chat} />
      </h1>
      <MessageList messages={chat?.messages} />
      <MessageForm chat={chat} setChat={setChat} />
    </div>
  );
}
