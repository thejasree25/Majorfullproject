import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Navbar() {
  const { user } = useAuth();
  return (
    <nav className="p-4 flex justify-between items-center bg-white shadow">
      <Link to="/" className="font-bold text-xl">Review Portal</Link>
      <div className="flex gap-4 items-center">
        <Link to="/">Home</Link>
        {user && <Link to="/my-list">My List</Link>}
        {user ? (
          <>
            <span>{user.email}</span>
            <button onClick={() => signOut(auth)}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
