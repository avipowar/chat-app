- set up the project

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