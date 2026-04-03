import { useState, useEffect } from "react";

function App() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    courseName: "",
    courseCode: "",
    instructor: "",
    credits: "",
    status: "Open",
  });

  const [editingId, setEditingId] = useState(null);

  // 🔹 GET COURSES
  const fetchCourses = async () => {
    const res = await fetch("http://localhost:5000/api/courses");
    const data = await res.json();
    setCourses(data.data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // 🔹 HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 ADD / UPDATE
  const handleSubmit = async () => {
    if (!form.courseName || !form.courseCode) {
      alert("Fill required fields");
      return;
    }

    if (editingId) {
      await fetch(`http://localhost:5000/api/courses/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditingId(null);
    } else {
      await fetch("http://localhost:5000/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm({
      courseName: "",
      courseCode: "",
      instructor: "",
      credits: "",
      status: "Open",
    });

    fetchCourses();
  };

  // 🔹 DELETE
  const deleteCourse = async (id) => {
    await fetch(`http://localhost:5000/api/courses/${id}`, {
      method: "DELETE",
    });
    fetchCourses();
  };

  // 🔹 EDIT
  const editCourse = (course) => {
    setForm(course);
    setEditingId(course._id);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Course Registration System</h1>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input
          name="courseName"
          placeholder="Course Name"
          value={form.courseName}
          onChange={handleChange}
        />

        <input
          name="courseCode"
          placeholder="Course Code"
          value={form.courseCode}
          onChange={handleChange}
        />

        <input
          name="instructor"
          placeholder="Instructor"
          value={form.instructor}
          onChange={handleChange}
        />

        <input
          name="credits"
          placeholder="Credits"
          value={form.credits}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option>Open</option>
          <option>Closed</option>
        </select>

        <button onClick={handleSubmit}>
          {editingId ? "Update Course" : "Add Course"}
        </button>
      </div>

      {/* COURSE LIST */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {courses.map((course) => (
          <div
            key={course._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>{course.courseName}</h3>
            <p><b>Code:</b> {course.courseCode}</p>
            <p><b>Instructor:</b> {course.instructor}</p>
            <p><b>Credits:</b> {course.credits}</p>
            <p>
              <b>Status:</b>{" "}
              <span style={{ color: course.status === "Open" ? "green" : "red" }}>
                {course.status}
              </span>
            </p>

            <button onClick={() => editCourse(course)}>Edit</button>
            <button onClick={() => deleteCourse(course._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;