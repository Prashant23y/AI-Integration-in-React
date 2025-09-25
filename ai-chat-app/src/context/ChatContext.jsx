import { createContext, useContext, useEffect, useState } from "react";

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem("chat_messages");
        return saved ? JSON.parse(saved) : [];
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        localStorage.setItem("chat_messages", JSON.stringify(messages));
    }, [messages]);

    const sendMessage = async (text) => {
        const userMsg = { role: "user", text, time: new Date().toLocaleTimeString() };
        setMessages((prev) => [...prev, userMsg]);
        setLoading(true);
        setError(null);

        try {
            const res = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`,
                },
                body: JSON.stringify({
                    model: "gemini-1.5-flash",
                    messages: [{ role: "user", content: text }],
                }),
            });

            if (!res.ok) throw new Error("API error");

            const data = await res.json();
            const reply = data?.choices?.[0]?.message?.content || "No response";

            const aiMsg = { role: "assistant", text: reply, time: new Date().toLocaleTimeString() };
            setMessages((prev) => [...prev, aiMsg]);
        } catch (err) {
            setError("Failed to fetch AI response");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ChatContext.Provider value={{ messages, sendMessage, loading, error }}>
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    return useContext(ChatContext);
}
