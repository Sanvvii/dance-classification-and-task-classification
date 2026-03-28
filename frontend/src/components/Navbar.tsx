import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full bg-black/70 backdrop-blur-md text-white px-10 py-4 flex justify-between items-center z-50"
    >
      <Link to="/" className="text-2xl font-bold tracking-widest">
        Nritya Sastra
      </Link>

      <div className="space-x-8 text-lg">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/learn">Learn</Link>
        <Link to="/classify">Classify</Link>
        <Link to="/live-mudra">Live Mudra</Link>

        {!user ? (
          <>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        ) : (
          <>
            <Link to="/account">Account</Link>
            <button onClick={logout}>Sign Out</button>
          </>
        )}
      </div>
    </motion.nav>
  );
}