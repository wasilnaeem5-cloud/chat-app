const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const { Server } = require("socket.io");
require("dotenv").config();

const Message = require("./models/Message");
const authRoutes = require("./routes/auth");

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);

// SERVER + SOCKET
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// SOCKET LOGIC
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("sendMessage", async (data) => {
    try {
      console.log("Incoming message:", data);

      if (!data.user || !data.text) {
        console.log("Invalid message data");
        return;
      }

      const savedMsg = await Message.create({
        user: data.user,
        text: data.text
      });

      console.log("Message saved:", savedMsg);
      io.emit("receiveMessage", savedMsg);

    } catch (err) {
      console.log("Message save error:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});


// DB CONNECTION
mongoose
.connect(process.env.MONGO_URI, { dbName: "chatapp" })
  .then(() => {
    console.log("MongoDB Connected");
    server.listen(process.env.PORT, () =>
      console.log("Server running on port 5000")
    );
  })
  .catch((err) => console.log("Mongo error:", err));
