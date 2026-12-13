const server = require('express');
const { connectDB } = require('./config/db');
const userRoutes = require('./Routes/userrouter');
const app = server();
app.use(server.json());
app.use('/users',userRoutes);
app.use('/users/admin',userRoutes);

connectDB().then(()=>{
     app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });
});