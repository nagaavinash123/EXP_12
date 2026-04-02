import React, { useState } from "react";
import { addStudent } from "../services/StudentService";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(student).then(() => {
      alert("Student Added");
      navigate("/");
    });
  };

  return (
    <div style={{textAlign:"center"}}>
      <h3>Add Student</h3>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} /><br/><br/>
        <input name="email" placeholder="Email" onChange={handleChange} /><br/><br/>
        <input name="course" placeholder="Course" onChange={handleChange} /><br/><br/>

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default AddStudent;