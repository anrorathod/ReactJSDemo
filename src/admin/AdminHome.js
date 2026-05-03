import { Link } from "react-router-dom";

function AdminHome() {
  return (
    <div className="container text-center mt-5">
      <h2>Admin Home</h2>

      <Link to="/">Back to Login</Link>
    </div>
  );
}

export default AdminHome;