import { useEffect, useState } from "react";

// Yksinkertainen AI-chatbot Reactilla
// Chatbot avautuu joko:
// 1) käyttäjän klikatessa painiketta oikeassa alakulmassa
// 2) automaattisesti 5 sekunnin kuluttua sivun latauksesta

export default function App() {
  const [open, setOpen] = useState(false); // chatbotin näkyvyys
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hei! Olen AI-chatbot 🤖 Miten voin auttaa?" }
  ]);
  const [input, setInput] = useState(""); // käyttäjän syöte

  // Avataan chatbot automaattisesti 5 sekunnin jälkeen
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Lähetä viesti ja simuloi AI-vastausta
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    // Simuloitu AI-vastaus (oikeassa projektissa tähän OpenAI API tms.)
    setTimeout(() => {
      const botMessage = {
        sender: "bot",
        text: `AI vastaa: ymmärsin viestisi → "${userMessage.text}"`
      };
      setMessages(prev => [...prev, botMessage]);
    }, 800);
  };

  return (
    <div>
      {/* Chatbotin avauspainike */}
      <button
  onClick={() => setOpen(!open)}
  style={{
    position: "fixed",
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: "50%",
    backgroundColor: "#0057b8",
    border: "none",
    cursor: "pointer",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    fontSize: 26,
    padding: 0
  }}
>
  <span style={{ lineHeight: 1 }}>💬</span>

</button>


      {/* Chatbot-ikkuna */}
      {open && (
        <div
          style={{
            position: "fixed",
            right: 20,
            bottom: 90,
            width: 300,
            height: 400,
            backgroundColor: "#ffffff",
            borderRadius: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column"
          }}
        >
          {/* Otsikko */}
          <div
            style={{
              backgroundColor: "#0057b8",
              color: "white",
              padding: 10,
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
              textAlign: "center",
              fontWeight: "bold"
            }}
          >
            AI Chatbot
          </div>

          {/* Viestialue */}
          <div style={{ flex: 1, padding: 10, overflowY: "auto" }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  marginBottom: 8,
                  textAlign: msg.sender === "user" ? "right" : "left"
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 10px",
                    borderRadius: 8,
                    backgroundColor:
                      msg.sender === "user" ? "#d1e7ff" : "#9e9e9eff"
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          {/* Syöttökenttä */}
          <div style={{ display: "flex", padding: 10 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Kirjoita viesti..."
              style={{ flex: 1, padding: 6 }}
            />
            <button onClick={sendMessage} style={{ marginLeft: 6 }}>
              Lähetä
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

