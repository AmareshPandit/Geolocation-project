const express= require('express');
const app= express();
const path= require('path');

const http = require('http');
const serverio =require('socket.io');
const server = http.createServer(app);
const io = serverio(server);

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname,'public')));
app.get('/',(req,res)=>{
    res.render('index.ejs');
})
io.on('connection',function(socket){
    socket.on('send-location',(data)=>{
        io.emit('receive-location',{id: socket.id, ...data});
    })
    console.log('connected');


socket.on('disconnect',()=>{
    io.emit('user-disconnected',socket.id)
})
})
server.listen(3000,()=>{
    console.log('server is running on port 3000')
})
