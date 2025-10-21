const express = require('express');   // Express module import kar raha hai
const app = express();                // App (server) bana raha hai
app.use(express.json());              // JSON data samajhne ke liye middleware

let users =[];                        // ye array humara temporary database hoga
let nextId =1;                           // har naya user ke liye id

// Simple route (homepage)
app.get('/', (req, res) => {          // Jab GET / aayega to ye chalega
  res.send("Server chl rha h");       // Response me text bhej raha hai
});

// CREATE: naya user add karne ke liye route
app.post('/users',(req,res)=>{
    const newUser = {id:nextId++,...req.body};
    users.push(newUser);
    res.status(201).send({
        message:"user added succesfully",
        data:newUser
    });
});

// READ: saare users dekhne ke liye
app.get('/users', (req, res) => {
  res.send(users); // users array wapas bhej dega
});


//Update:chlo bc update karee
app.put('/users/:id',(req,res)=>{
    const userId=parseInt(req.params.id);//url sae id uthayi
    const updatedData = req.body; //json ki body sae new data

    const userIndex = users.findIndex(u=>u.id===userId);

    if(userIndex === -1){
        return res.status(404).send({message:"user nhi mila bhenchod"});
    }

    //merging the old data with new data bhenchoooooooooooooooood
    users[userIndex]={...users[userIndex],...updatedData};

    res.send({
        message:"User update ho gya bhenchood",
        data:users[userIndex]
    });
    
})

//updated ko ya single ko get krte h bc 
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);     // URL se id li
    const user = users.find(u => u.id === userId); // array me dhoonda

    if(!user){  // user mila ya nahi
        return res.status(404).send({message:"user nhi mila bhai"});
    }

    res.send(user); // mil gaya toh bhej do
});


// Delete user by ID
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);                // URL se id li
    const userIndex = users.findIndex(u => u.id === userId); // array me index dhunda

    if (userIndex === -1) {                                // agar user nahi mila
        return res.status(404).send({ message: "user nhi mila bhai yaar" });
    }

    const deletedUser = users.splice(userIndex, 1);        // array se hata diya

    res.send({
        message: "user deleted successfully",               // confirm message
        data: deletedUser[0]                                // deleted user object bheja
    });
});













// Server start kar raha hai
app.listen(3000, () => {              // Port 3000 pe sun raha hai
  console.log('server is running on http://localhost:3000'); // Start hone pe msg dikhayega
});
