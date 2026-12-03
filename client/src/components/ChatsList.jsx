import { useEffect, useState } from "react";
import ChatSimple from "./ChatSimple";

export default function ChatsList() {
  const [chats, setChats] = useState(null);

  useEffect(() => {
    fetch("/api/v1/chats/me", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setChats(data));
  }, []);

  return (
    <div>
      <h2>Chats</h2>
      {chats ? (
        <ul>
          {chats?.map((chat) => (
            <li key={chat?.id}>
              <ChatSimple chat={chat?.chat} />
            </li>
          ))}
        </ul>
      ) : (
        <p>It seems like you have no chats!</p>
      )}
    </div>
  );
}
