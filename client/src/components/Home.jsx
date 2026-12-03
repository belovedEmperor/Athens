import { useOutletContext } from "react-router";
import UsersList from "./UsersList";
import ChatsList from "./ChatsList";

export default function Home() {
  const { user } = useOutletContext();

  return (
    <div>
      {!user ? (
        <>
          <p>Looks like you're not logged in!</p>
          <a href="/auth/login">Login</a>
        </>
      ) : (
        <>
          <UsersList />
          <ChatsList />
        </>
      )}
    </div>
  );
}
