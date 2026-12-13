const server = require("express");
const { connectDB } = require("./config/db");
const user = require("./models/User");
const app = server();
app.use(server.json());
app.get("/users", async (req, res) => {
  const User = await user.find();
  res.status(200).json(User);
});
app.get("/users/:id", async (req, res) => {
  const User = await user.findById(req.params.id);
  res.status(200).json(User);
});
app.post("/users", async (req, res) => {
  const User = await user.create(req.body);
  res.status(200).json(User);
});
app.post("/users/many", async (req, res) => {
  try {
    const Users = await user.insertMany(req.body);
    res.status(201).json(Users);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});
app.put("/users/:id", async (req, res) => {
  const User = await user.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      age: req.body.age,
      email: req.body.email,
      role: req.body.role,
      city: req.body.city,
      country: req.body.country,
    },
    { new: true },
  );
  res.status(200).json(User);
});
app.delete("/users/:id", async (req, res) => {
  const User = await user.findByIdAndDelete(req.params.id);
  res.status(200).json({
    message: "User Deleted Successfully",
    user: User[0],
  });
});
connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });
});
