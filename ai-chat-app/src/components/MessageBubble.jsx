export default function MessageBubble({ role, text, time }) {
    return (
        <div className={`bubble ${role}`}>
            <p>{text}</p>
            <span className="time">{time}</span>
        </div>
    );
}
