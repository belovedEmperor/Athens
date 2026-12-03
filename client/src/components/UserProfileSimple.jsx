export default function UserProfileSimple({ userProfile }) {
  return <a href={`/users/${userProfile?.userId}`}>{userProfile?.username}</a>;
}
