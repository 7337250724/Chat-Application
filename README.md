# Chat Application

This is a real-time messaging system built using TypeScript and WebSocket. The application allows users to send and receive messages in real-time.

## Project Structure

```
chat-app
├── src
│   ├── server.ts        # Entry point for the server-side of the chat application
│   ├── client.ts        # Client-side code for connecting to the WebSocket server
│   ├── socket.ts        # Manages WebSocket connections and events
│   └── types
│       └── index.ts     # Defines interfaces for messages and users
├── package.json         # npm configuration file
├── tsconfig.json        # TypeScript configuration file
└── README.md            # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd chat-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the server:
   ```
   npm run start
   ```

2. Open the client in your browser:
   - Navigate to `http://localhost:3000` (or the port specified in your server configuration).

3. Start chatting!

## Features

- Real-time messaging using WebSocket.
- User-friendly interface for sending and receiving messages.
- Handles multiple users and broadcasts messages to all connected clients.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.