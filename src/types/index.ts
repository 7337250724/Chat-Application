export interface Message {
    sender: User;
    content: string;
    timestamp: Date;
}

export interface User {
    id: string;
    username: string;
}