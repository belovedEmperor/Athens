import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router";

export default function UserProfileFull() {
  const { user } = useOutletContext();
  const { id } = useParams();
  const [userProfile, setUserProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/api/v1/profiles/${id}`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setUserProfile(data));
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();

    const res = await fetch("/api/v1/chats", {
      credentials: "include",
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        type: "DIRECT",
        members: [
          { id: user?.id, role: "MEMBER" },
          { id: Number(id), role: "MEMBER" },
        ],
      }),
    });

    if (res.ok) {
      const chat = await res.json();
      navigate(`/chats/${chat.id}`);
    } else {
      const res = await fetch(`/api/v1/chats/me/direct/${id}`, {
        credentials: "include",
        method: "GET",
      });
      if (res.ok) {
        const chat = await res.json();
        navigate(`/chats/${chat.id}`);
      }
    }
  }

  return (
    <div>
      <h1>{userProfile?.username}</h1>
      <h2>Bio</h2>
      <p>{userProfile?.bio ? userProfile?.bio : "User has no bio."}</p>
      <form onSubmit={onSubmit}>
        <button type="submit">Message</button>
      </form>
    </div>
  );
}
