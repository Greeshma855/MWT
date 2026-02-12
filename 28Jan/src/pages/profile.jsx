import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const username = useContext(UserContext);

  return (
    <div>
      <h2>Profile</h2>
      <h3>Username: {username}</h3>
    </div>
  );
}

export default Profile;
