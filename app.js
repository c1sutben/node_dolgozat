import express from "express";

const PORT = 3030;
const app = express();
app.use(express.json);
app.use(express.static("public"));

const students = [
  { id: 1, name: "Kovács László", subject: "Math" },
  { id: 2, name: "Nagy Rita", subject: "Literature" },
  { id: 3, name: "Kovács László", subject: "Biology" },
  { id: 4, name: "Müller László", subject: "History" },
];

app.get("/students/:id", (req, res) => {
  const id = req.params.id;
  const student = students.find((student) => student.id == id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  return res.status(200);
});

app.post("/students", (req, res) => {
  const { name, subject } = req.body;
  if (!name || !subject) {
    return res.status(400).json({ message: "Name and subject required" });
  }
  const id = students[students.length - 1]?.id + 1;
  const student = { id, name, subject };
  students.push(student);
  return res.json(201).json(student);
});

app.put("students/:id", (req, res) => {
  const id = req.params.id;
  const student = students.find((student) => student.id == id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  const {name, subject} = req.body
  if (!name || !subject) {
    return res.status(400).json({ message: "Name and subject required" });
  }
  student.name = name;
  student.subject = subject;
  return res.status(200).json(student)
});

app.listen(PORT, () => {
  console.log(`Server runs on ${PORT}`);
});
