const express = require('express');
const cors =require('cors');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors())

app.get('/',(req, res)=>{
    res.send('users server is available');

})

const users= [
    { id: 1, name: 'Sabana', email: 'sabana@gmail.com'},
    { id: 1, name: 'Sabnoor', email: 'sabnoor@gmail.com'},

    { id: 1, name: 'Sabila noor', email: 'sabila@gmail.com'},

]
app.get('/users', (req, res)=>{
    res.send(users);
})
app.post('/users',(req ,res)=>{
    console.log('post method called');
    
})

app.listen(port, ()=>{
    console.log(`Users Server started on Port:${port}`);
    
})