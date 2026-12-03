import Message from "./Message";

export default function MessageList({ messages }) {
  return messages?.length > 0 ? (
    <ul>
      {messages?.map((message) => (
        <li key={message?.id}>
          <Message message={message} />
        </li>
      ))}
    </ul>
  ) : (
    <p>It seems like there are no messages in this chat!</p>
  );
}
