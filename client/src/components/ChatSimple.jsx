import { useOutletContext } from "react-router";

export default function ChatSimple({ chat }) {
  const { user } = useOutletContext();
  const chatName =
    chat?.type === "DIRECT"
      ? chat?.members?.find((member) => member.userId !== user?.id).user
          ?.userProfile.username
      : chat?.name;

  return <a href={`/chats/${chat?.id}`}>{chatName}</a>;
}
