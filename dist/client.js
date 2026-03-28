"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_client_1 = require("socket.io-client");
const socket = (0, socket_io_client_1.io)();
const messageInput = document.getElementById("messageInput");
const messageList = document.getElementById("messageList");
const sendButton = document.getElementById("sendButton");
const usernameInput = document.getElementById("usernameInput");
const loginContainer = document.getElementById("loginContainer");
const chatContainer = document.getElementById("chatContainer");
const setUsernameButton = document.getElementById("setUsernameButton");
let currentUser = "Anonymous";
setUsernameButton.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    if (username) {
        currentUser = username;
        socket.emit("set username", username);
        loginContainer.style.display = "none";
        chatContainer.style.display = "flex";
    }
});
sendButton.addEventListener("click", () => {
    const message = messageInput.value.trim();
    if (message) {
        socket.emit("chat message", message);
        messageInput.value = "";
        messageInput.focus();
    }
});
messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendButton.click();
    }
});
socket.on("chat message", (msg) => {
    const listItem = document.createElement("div");
    listItem.className = `message ${msg.sender.username === currentUser ? 'sent' : 'received'}`;
    const time = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    listItem.innerHTML = `
        <div class="message-info">
            <span class="sender">${msg.sender.username}</span>
            <span class="time">${time}</span>
        </div>
        <div class="content">${msg.content}</div>
    `;
    messageList.appendChild(listItem);
    messageList.scrollTop = messageList.scrollHeight;
});
