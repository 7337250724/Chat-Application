import { io } from "socket.io-client";
import { Message } from "./types";

const socket = io();

const messageInput = document.getElementById("messageInput") as HTMLInputElement;
const messageList = document.getElementById("messageList") as HTMLUListElement;
const sendButton = document.getElementById("sendButton") as HTMLButtonElement;
const usernameInput = document.getElementById("usernameInput") as HTMLInputElement;
const loginContainer = document.getElementById("loginContainer") as HTMLDivElement;
const chatContainer = document.getElementById("chatContainer") as HTMLDivElement;
const setUsernameButton = document.getElementById("setUsernameButton") as HTMLButtonElement;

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

socket.on("chat message", (msg: Message) => {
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