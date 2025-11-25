import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { logout } from "../store/authSlice";

export default function Dashboard() {
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        setError("");
        const res = await fetch('/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to load profile');
        }

        const data = await res.json();
        setProfile(data);
      } catch (err) {
        setError(err.message || 'Error loading profile');
      }
    }

    if (token) {
      loadProfile();
    }
  }, [token]);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Token stored in Redux:</p>
      <code>{token}</code>
      <br />
      <button onClick={() => dispatch(logout())}>Logout</button>

      <hr />

      <h3>Protected API response:</h3>
      {profile && (
        <pre>{JSON.stringify(profile, null, 2)}</pre>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
