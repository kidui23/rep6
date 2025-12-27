const express = require("express");
const app = express();

const mainRoutes = require("./routes/mainRoutes");


app.use(express.json());


app.use("/api", mainRoutes);


app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


