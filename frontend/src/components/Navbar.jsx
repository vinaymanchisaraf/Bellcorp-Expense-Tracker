import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <Link to="/">Dashboard</Link>
      <Link to="/explorer">Explorer</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;
