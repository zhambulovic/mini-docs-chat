import { useState, useEffect, useRef } from "react";
import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";

interface Message {
  text: string;
  from: "user" | "assistant";
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket("wss://echo.websocket.events");

    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, { text: event.data, from: "assistant" }]);
    };

    ws.current.onopen = () => console.log("WebSocket connected");
    ws.current.onclose = () => console.log("WebSocket disconnected");

    return () => ws.current?.close();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { text: input, from: "user" }]);
    ws.current?.send(input);
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Чат-ассистент
      </Typography>

      <Paper
        sx={{
          height: 400,
          overflowY: "auto",
          p: 2,
          mb: 2,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {messages.map((msg, idx) => (
          <Box
            key={idx}
            sx={{
              display: "flex",
              justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
            }}
          >
            <Paper
              elevation={2}
              sx={{
                p: 1.5,
                bgcolor: msg.from === "user" ? "primary.main" : "grey.300",
                color: msg.from === "user" ? "white" : "black",
                maxWidth: "70%",
                wordBreak: "break-word",
              }}
            >
              {msg.text}
            </Paper>
          </Box>
        ))}
      </Paper>

      <Box sx={{ display: "flex", gap: 1 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Введите сообщение..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <Button variant="contained" onClick={sendMessage}>
          Отправить
        </Button>
      </Box>
    </Container>
  );
}
