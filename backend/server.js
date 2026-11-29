
const express = require("express");

const app = express();

// Allows the server to read JSON data
app.use(express.json());

// Temporary student records
let students = [
    {
        id: 1,
        name: "Rahul",
        course: "Computer Engineering",
        phone: "9876543210"
    }
];

// 1. GET - View all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 2. POST - Add a new student
app.post("/students", (req, res) => {
    const newStudent = {
        id: Date.now(),
        name: req.body.name,
        course: req.body.course,
        phone: req.body.phone
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent
    });
});

// 3. PUT - Replace a student's complete record
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, course, phone } = req.body;

    if (!name || !course || !phone) {
        return res.status(400).json({
            message: "Please provide name, course and phone"
        });
    }

    students[index] = { id, name, course, phone };

    res.json({
        message: "Student record replaced!",
        student: students[index]
    });
});

// 4. PATCH - Update selected student details
app.patch("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, course, phone } = req.body;

    if (name !== undefined) student.name = name;
    if (course !== undefined) student.course = course;
    if (phone !== undefined) student.phone = phone;

    res.json({
        message: "Student details updated!",
        student: student
    });
});

// 5. DELETE - Remove a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(index, 1);

    res.json({ message: "Student deleted successfully!" });
});

// Start server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

