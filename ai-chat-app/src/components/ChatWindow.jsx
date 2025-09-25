import { useEffect, useRef } from "react";
import { useChat } from "../context/ChatContext";
import MessageBubble from "./MessageBubble";

export default function ChatWindow() {
    const { messages } = useChat();
    const ref = useRef();

    useEffect(() => {
        ref.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="chat-window">
            {messages.map((msg, i) => (
                <MessageBubble key={i} {...msg} />
            ))}
            <div ref={ref}></div>
        </div>
    );
}
