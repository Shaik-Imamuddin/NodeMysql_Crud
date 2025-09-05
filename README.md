# NodeMysql_Crud
Tested using Postman for API calls.

libraries need to install
    npm install mysql2
    npm install express

clone the repo and run the project using
	node crud.js

Tech Stack:
    Node.js – Backend runtime
    Express.js – API framework
    MySQL – Database
    Postman – API testing


// HTTP methos used

// POST is used when you want to create new data.
// GET is used to retrieve or read data.
// PUT is used to modify or update existing data.
// DELETE is used to remove data.

GET Api - http://localhost:2000/users
POST Api - http://localhost:2000/users
PUT Api - http://localhost:2000/users/username
DELETE Api - http://localhost:2000/users/username

Database and Table: 
    create database node;
    create table users(username VARCHAR(10),password VARCHAR(10),name VARCHAR(50),email VARCHAR(80));

Explanation of project:
// listen() ->used to start the server.
// Starts your Express server and listens for incoming requests on the given PORT.
// When a request (like GET, POST, etc.) is made to the server
// Express handles it via the routes (like /users, /users/:username) you've defined.

// req.params is an object that contains route parameters from the URL in Express.
// use req.params when you define route parameters in your route path, typically using a colon (:) syntax.

// You define a dynamic part in your route as :username.
// Express captures the value from the URL and puts it in req.params.username.
// refer put and delete methods there we have used the parameter with : syntax
// app.put('/users/:username',(req,res)=>{
//     const {password,name,email} = req.body;
//     const {username} = req.params;
//     connection.query('update users set password=?,name=?,email=? where username=?' , [password, name, email, username], (err, result) => {
//         if(err){
//             return res.status(500).send(err.message);
//         }
//         res.send('User Updated Sucessfully');
//     })
// })


// req.body contains data sent in the body of a POST, PUT, or PATCH request.
// Request body (usually JSON/form data)

// To use it, you need middleware like:

// app.use(express.json()); // for JSON data