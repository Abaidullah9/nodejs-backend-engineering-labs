const server = require('express');
const { connectDB } = require('./config/db');
const users = require('./models/User');
const app = server();
app.use(server.json());
app.get('/users',async(req,res)=>{
    const User = await users.find();
    res.json(User);
});
app.get('/users/admin',async(req,res)=>{
    const adminUser = await users.find(
        {
            role : 'Admin'
        }
    );
    res.json(adminUser);
});
app.get('/users/search',async(req,res)=>{
    const User = await users.find(
        {
            name :  {
                $regex : req.query.name,
                $options : 'i'
            }
        }
    ).select('name age email')
    ;
    res.json(User);
});

app.get('/users/sort',async(req,res)=>{
    const sortedUser = await users.find().sort({
        age : -1
    });
    res.json(sortedUser);
});
app.get('/users/page',async(req,res)=>{
    const page = Number(req.query.page)|| 1;
    const limit = Number(req.query.limit)|| 2;

    const User = await users.find().skip((page-1)*limit).limit(limit);
    res.json(User);
});
app.get('/users/count',async(req,res)=>{
    const totalUser = await users.countDocuments()
    res.json(totalUser);
});