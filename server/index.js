import { Socket } from "dgram";
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express()
const server = http.createServer(app) // http server
const io = new Server(server) // webSocket server

io.on('connection', (socket)=> {
    console.log("User Connected:", socket.id); // this run when new usr connects to Socket.io


    socket.on("send_message", (data)=> {
        console.log("message:", data);

        // send to all users
        io.emit("receive_message", data);
    })

    socket.on("disconnect", ()=>{
        console.log("User disconnected:", socket.id)
    })
})

server.listen(3000, ()=>{
    console.log("server is running on port 3000")
})