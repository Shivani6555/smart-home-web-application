const express = require("express");
const app = express();
const PORT = 3000;

// Middleware (JSON data read karne ke liye)
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Smart Home Backend Running 🚀");
});

// Server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});


app.post("/device", (req, res) => {
    const { device } = req.body;

    res.json({
        message: `${device} toggled successfully`
    });
});