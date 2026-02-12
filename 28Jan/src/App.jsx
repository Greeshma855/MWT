import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import Timer from "./pages/timer";
import Profile from "./pages/profile";
import { UserContext } from "./context/UserContext";

function App() {
  const username = "JohnDoe";

  return (
    <UserContext.Provider value={username}>
      <Router>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/timer">Timer</Link> |{" "}
          <Link to="/profile">Profile</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Router>
    </UserContext.Provider>
  );
}

export default App;
