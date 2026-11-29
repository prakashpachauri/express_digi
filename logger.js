import express from "express";
const app = express();
const port = 8000;

app.get("/login", (req, res) => {
  res.status(200).send("You are logged in");
});

app.listen(port, (req, res) =>
  console.log(`Server started successfully ${port}`),
);
