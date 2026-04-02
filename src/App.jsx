import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  // Dummy data (if backend not connected)
  useEffect(() => {
    setStudents([
      { id: 1, name: "John Smith", email: "john.smith@example.com", course: "Computer Science" },
      { id: 2, name: "Sarah Johnson", email: "sarah.johnson@example.com", course: "Mathematics" },
      { id: 3, name: "Michael Brown", email: "michael.brown@example.com", course: "History" },
    ]);
  }, []);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleAddStudent = () => {
    if (!student.name || !student.email || !student.course) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      ...student,
    };

    setStudents([...students, newStudent]);
    setStudent({ name: "", email: "", course: "" });
    setShowForm(false);
  };

  const handleEditClick = (stu) => {
    setEditingStudent(stu.id);
    setStudent({
      name: stu.name,
      email: stu.email,
      course: stu.course,
    });
    setShowForm(true);
  };

  const handleUpdateStudent = () => {
    const updatedStudents = students.map((stu) =>
      stu.id === editingStudent ? { ...stu, ...student } : stu
    );

    setStudents(updatedStudents);
    setEditingStudent(null);
    setStudent({ name: "", email: "", course: "" });
    setShowForm(false);
  };

  const handleDeleteStudent = (id) => {
    const filteredStudents = students.filter((stu) => stu.id !== id);
    setStudents(filteredStudents);
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <div className="tabs">
        <button className="tab-btn active">Student List</button>
        <button className="tab-btn" onClick={() => {
          setShowForm(true);
          setEditingStudent(null);
          setStudent({ name: "", email: "", course: "" });
        }}>
          Add Student
        </button>
      </div>

      {!showForm ? (
        <>
          <h2>Student List</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((stu) => (
                <tr key={stu.id}>
                  <td>{stu.id}</td>
                  <td>{stu.name}</td>
                  <td className="email">{stu.email}</td>
                  <td>{stu.course}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEditClick(stu)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDeleteStudent(stu.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="add-new-btn" onClick={() => setShowForm(true)}>
            Add New Student
          </button>
        </>
      ) : (
        <div className="form-container">
          <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={student.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={student.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={student.course}
            onChange={handleChange}
          />

          {editingStudent ? (
            <button className="save-btn" onClick={handleUpdateStudent}>
              Update Student
            </button>
          ) : (
            <button className="save-btn" onClick={handleAddStudent}>
              Save Student
            </button>
          )}

          <button className="cancel-btn" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default App;