import { useSelector } from "react-redux";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <div style={{ padding: 20 }}>
      <h1>Redux + JWT</h1>
      {token ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
