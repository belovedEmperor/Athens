import { useEffect, useState } from "react";
import UserProfileSimple from "./UserProfileSimple";

export default function UsersList() {
  const [userProfiles, setUserProfiles] = useState(null);

  useEffect(() => {
    fetch("/api/v1/profiles")
      .then((res) => res.json())
      .then((data) => setUserProfiles(data));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {userProfiles?.map((userProfile) => (
          <li key={userProfile.id}>
            <UserProfileSimple userProfile={userProfile} />
          </li>
        ))}
      </ul>
    </div>
  );
}
