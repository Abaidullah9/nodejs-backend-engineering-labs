const server = require('express');
const app = server();
app.use(server.json());
var auth = [
    { name: 'abaidullah', password: '123456' },
    { name: 'ali', password: '012345' },
    { name: 'ahmad', password: '321456' }
];
// to login
app.post('/api/users/login', (req, res) => {
    const { name, password } = req.body;
    for (let i = 0; i < auth.length; i++) {
        if (auth[i].name === name && auth[i].password === password) {
            return res.status(200).json({ message: 'Login Successful' });
        }
    }
    res.status(401).json({ message: 'Login Failed' });
});
// to get all users list
// app.get('/api/users',(req,res)=>{
//     res.status(200).json(auth);
// });
// to get a single user details
app.get('/api/users/add/:name', (req, res) => {
    var name = req.params.name;
    for (let i = 0; i < auth.length; i++) {
        if (auth[i].name === name) {
            return res.status(200).json(auth[i]);
        }
    }
    res.status(404).json({ message: 'User not found' });
});
// to add new user
app.post('/api/users/add', (req, res) => {
    const { name, password } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });
    if (!password) return res.status(400).json({ message: "Password is required" });
    let newuser = {
        name: req.body.name,
        password: req.body.password
    };
    for (let i = 0; i < auth.length; i++) {
        if ((auth[i].name == name)) {
            return res.status(409).json({
                message: "User Already exists"
            })
        }
    }
    auth.push(newuser);
    res.status(201).json(newuser);
});
// to get a single user details
app.put('/api/users/select/:name', (req, res) => {
    let name = req.params.name;
    let password = req.body.password;
    if (!name) { return res.status(400).json({ message: "Name is required" }) }
    if (!password) { return res.status(400).json({ message: "Password is required" }) }


    for (let i = 0; i < auth.length; i++) {
        if (auth[i].name === name) {
            auth[i].password = req.body.password;
            return res.status(200).json(auth[i]);
        }
    }
    res.status(404).json({ message: 'User not found' });
});
// to delete a single user 
app.delete('/api/users/delete/:name', (req, res) => {
    var name = req.params.name;
    for (let i = 0; i < auth.length; i++) {
        if (auth[i].name === name) {
            auth.splice(i, 1);
            return res.status(200).json({ message: 'User is Deleted' });
        }
    }
    res.status(404).json({ message: 'User not found' });

});

app.listen(3004, () => {
    console.log('Server Is running on http://localhost:3004');
})