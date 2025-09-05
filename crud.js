const mysql = require('mysql2');
const express = require('express');

const app = express();
const PORT = 2000;

//built-in middleware parses incoming requests with JSON payloads and makes the data available in req.body
app.use(express.json());

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Your SQL Password',
  database: 'node'

});

connection.connect((err) => {
  if (err) {
    console.error('Connection not Established:', err.message);
    return;
  }
  console.log('Connection Established');
});


//create user 
app.post('/users',(req,res)=>{
    const {username,password,name,email} = req.body;
    connection.query('insert into users (username,password,name,email) values (?,?,?,?)',[username,password,name,email],(err,result)=>{
        if(err){
            return res.status(500).send(err.message);
        }
        res.send('User added successfully');
    })
})

// select all users
app.get('/users',(req,res)=>{
    connection.query('SELECT * FROM users', (err, result) => {
        if (err) return res.status(500).send(err.message);
        res.json(result);
    });
})

//update user by username
app.put('/users/:username',(req,res)=>{
    const {password,name,email} = req.body;
    const {username} = req.params;
    connection.query('update users set password=?,name=?,email=? where username=?' , [password, name, email, username], (err, result) => {
        if(err){
            return res.status(500).send(err.message);
        }
        res.send('User Updated Sucessfully');
    })
})

//delete user by username
app.delete('/users/:username',(req,res)=>{
    const {username} = req.params;
    connection.query('Delete from users where username=?',[username],(err,result)=>{
        if(err){
            return res.status(500).send(err.message);
        }
        res.send('User Deleted sucessfully');
    })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});