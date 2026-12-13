const server = require('express');
const { connectDB } = require('./config/db');
const users = require('./models/User');
const app = server();
app.use(server.json());
app.get('/users', async (req, res) => {
  const User = await users.find();
  res.status(200).json(User);
});
app.get('/users/:id', async (req, res) => {
  const User = await users.findById(req.params.id);
  res.status(200).json(User);
});
app.get('/users/role/:role', async (req, res) => {
    const User = await users.find({role: req.params.role});
    res.status(200).json(User);
});
app.get('/users/age/:age', async (req, res) => {
    const User = await users.find().sort({age : 1});
    res.status(200).json(User);
});
app.post('/users', async (req, res) => {
  const User = await users.create(req.body);
  res.status(200).json(User);
});
app.post('/users/many', async (req, res) => {
  try {
    const Users = await users.insertMany(req.body);
    res.status(201).json(Users);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});
app.put('/users/:id', async (req, res) => {
  const User = await users.findByIdAndUpdate(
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
app.delete('/users/:id', async (req, res) => {
  const User = await users.findByIdAndDelete(req.params.id);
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
