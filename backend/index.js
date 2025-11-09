import express from 'express'
import bodyParser from 'body-parser'
import { Server } from 'socket.io'

const io = new Server({
    cors: true,
})
const app = express()

app.use(bodyParser.json());

const emailToSocketMapping = new Map()

io.on('connection',socket =>{
    console.log("New connection")
    socket.on('join-room',(data)=>{
        const {roomId, emailId} = data;
        console.log("User",emailId, "Joined room", roomId) 
        emailToSocketMapping.set(emailId, socket.id)
        socket.join(roomId)
        socket.emit("joined-room",{roomId})
        socket.broadcast.to(roomId).emit("User has been joined",{emailId})
    })
})

app.listen(8000,()=>console.log('Serever is running on 8000'))
io.listen(8001)