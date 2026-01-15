import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const fetchStudents = () => {
    fetch("http://localhost:6789/students")
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch(error => console.error("Error fetching students", error));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h1>Students List</h1>
      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
