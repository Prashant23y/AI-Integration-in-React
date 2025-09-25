import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { ChatProvider, useChat } from "./context/ChatContext";

function ChatApp() {
  const { error } = useChat();
  return (
    <div className="app">
      <h1>Gemini AI Chat</h1>
      {error && <p className="error">{error}</p>}
      <ChatWindow />
      <ChatInput />
    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <ChatApp />
    </ChatProvider>
  );
}
