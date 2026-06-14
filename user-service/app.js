const express = require('express');
const app = express();
app.use(express.json());

let users = [];

app.post('/register', (req, res) => {
    users.push(req.body);
    res.send("User Registered");
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(3001, () => {
    console.log("User service running on port 3001");
});
