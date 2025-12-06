import express from "express";
import cors from "cors";

const app = express();

// Allow specific frontend origin
app.use(cors({
  origin: "http://localhost:5173", // or http://localhost:3000
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// Example route
app.post("/login", (req, res) => {
  res.json({ code: 200, token: "sample-token" });
});

app.listen(8080, () => console.log("Server running on port 8080"));
