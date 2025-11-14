// This file defines TypeScript types and interfaces used throughout the application for better type safety.

export interface ChatMessage {
    id: string;
    user: string;
    content: string;
    timestamp: Date;
}

export interface User {
    id: string;
    name: string;
    avatarUrl: string;
}

export interface SidebarLink {
    label: string;
    path: string;
}

export interface ChatHeaderProps {
    title: string;
    user: User;
}

export interface ChatInputProps {
    onSend: (message: string) => void;
}

export interface MessageListProps {
    messages: ChatMessage[];
}