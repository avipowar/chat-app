- set up the project


# server side
- create server 
- write receive message webSocket.io logic

io.on("connection")
→ runs when new client connects
→ creates socket object for that user

socket.on("event")
→ used to receive data from that client

io.emit()
→ send message to all connected clients

socket.emit()
→ send message to only one client

socket.on("disconnect")
→ runs when client disconnects (tab close / internet issue)

# client side 
<script src="...">
→ loads socket.io client library in browser

io("http://localhost:3000")
→ connects browser to backend server
→ starts real-time communication

Frontend → socket.emit()
Backend → socket.on()
Backend → io.emit()
Frontend → socket.on()