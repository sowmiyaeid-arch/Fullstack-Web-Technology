const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory student data (acts like database)
let students = [];

// Simulate async DB operation
function fakeDBOperation(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, 500); // delay to simulate DB
    });
}

// ➕ Route to add student
app.post('/addStudent', async (req, res) => {
    try {
        const { name, company } = req.body;

        if (!name || !company) {
            return res.status(400).json({ message: "Name and Company required" });
        }

        const newStudent = { name, company };

        await fakeDBOperation(newStudent); // simulate async save
        students.push(newStudent);

        res.json({ message: "Student added successfully", student: newStudent });

    } catch (error) {
        res.status(500).json({ message: "Error adding student" });
    }
});

// 📄 Route to get all students
app.get('/students', async (req, res) => {
    try {
        const data = await fakeDBOperation(students); // simulate async fetch
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error fetching students" });
    }
});

// Server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});