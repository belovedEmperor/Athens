export default function Message({ message }) {
  return (
    <div>
      <a href={`/users/${message?.userId}`}>
        {message?.user?.userProfile?.username}
      </a>
      <p>{message?.text}</p>
    </div>
  );
}
