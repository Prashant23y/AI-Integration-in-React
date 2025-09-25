import { useState } from "react";
import { useChat } from "../context/ChatContext";

export default function ChatInput() {
    const [text, setText] = useState("");
    const { sendMessage, loading } = useChat();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        sendMessage(text);
        setText("");
    };

    return (
        <form className="chat-input" onSubmit={handleSubmit}>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message..."
                disabled={loading}
            />
            <button type="submit" disabled={loading}>
                {loading ? "..." : "Send"}
            </button>
        </form>
    );
}
