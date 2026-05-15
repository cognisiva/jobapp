import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../store/useAuth";

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ✅ Navbar */}
      <nav className="bg-white shadow p-4 flex justify-between">

        <h1 className="font-bold text-blue-600">
          JobPortal
        </h1>

        <div className="space-x-4 flex items-center">

          <Link to="/">Home</Link>
          <Link to="/saved">Saved</Link>

          {/* ✅ If NOT logged in */}
          {!user && <Link to="/login">Login</Link>}

         {user && (
  <>
    <span className="font-semibold">
      {user.role}
    </span>

    <span className="text-gray-500">
      ({user.username})
    </span>

    <button onClick={logout}>
      Logout
    </button>
  </>
)}


        </div>
      </nav>

      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}