import logo from "./assets/react.svg";
import "./App.css";
import { useState } from "react";

function Gt() {
  const hobbies = ["Film", "Music", "Sleep"];

  const student = {
    name: "Bui Binh Minh",
    studentID: "HE180852",
    className: "SE2004-NJ",
    major: "FER202",
  };

  const [status, setStatus] = useState(false);
  const [like, setLike] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "card dark" : "card"}>
      <img src={logo} alt="React Logo" className="logo" />
      <h1>{student.name}</h1>
      <p>Student ID: {student.studentID}</p>
      <p>Class name: {student.className}</p>
      <p>Major: {student.major}</p>
      <h2>List of hobbies</h2>
      <ul>
        {hobbies.map((hobby) => (
          <li>{hobby}</li>
        ))}
      </ul>
      <button
        className={status ? "online-btn" : "offline-btn"}
        onClick={() => setStatus(!status)}
      >
        {status ? "Online" : "Offline"}
      </button>
      <div className="like">
        <button onClick={() => setLike(like + 1)}>Like</button>
      </div>
      <p>Total Likes: {like}</p>
      <div className="dark-btn">
        <button className="dark-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <Gt />
    </div>
  );
}

export default App;
