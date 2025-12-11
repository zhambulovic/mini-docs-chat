import { useState, useEffect, useRef } from 'react';
import { Box, Button, Input, VStack, HStack, Text, Flex } from '@chakra-ui/react';

interface Message {
  text: string;
  from: 'user' | 'assistant';
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket('wss://echo.websocket.events');

    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, { text: event.data, from: 'assistant' }]);
    };

    ws.current.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.current.onclose = () => {
      console.log('WebSocket disconnected');
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;


    setMessages((prev) => [...prev, { text: input, from: 'user' }]);
    
    ws.current?.send(input);

    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <VStack spacing={4} p={4} align="stretch">
      <Box
        border="1px solid gray"
        borderRadius="md"
        p={4}
        height="400px"
        overflowY="auto"
      >
        {messages.map((msg, idx) => (
          <Flex key={idx} justify={msg.from === 'user' ? 'flex-end' : 'flex-start'} mb={2}>
            <Box
              bg={msg.from === 'user' ? 'blue.400' : 'gray.300'}
              color={msg.from === 'user' ? 'white' : 'black'}
              px={4}
              py={2}
              borderRadius="md"
              maxWidth="70%"
              wordBreak="break-word"
            >
              {msg.text}
            </Box>
          </Flex>
        ))}
      </Box>

      <HStack>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Введите сообщение..."
        />
        <Button colorScheme="blue" onClick={sendMessage}>
          Отправить
        </Button>
      </HStack>
    </VStack>
  );
};

export default ChatPage;
