
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
        <h1>Dynamic Website</h1>
        <p>Deployed using Node.js and Express.</p>
        <button onclick="fetch('/api/message')
        .then(r => r.text())
        .then(alert)">Click Me</button>
    `);
});

app.get("/api/message", (req, res) => {
    res.send("Hello! Server is working successfully.");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
