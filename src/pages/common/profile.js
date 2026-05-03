import { Link } from "react-router-dom";

function Profile() {
  return (
    <div className="container text-center mt-5">
      <h2>Profile Page</h2>

      <Link to="/home">Back to Home </Link>
    </div>
  );
}

export default Profile;