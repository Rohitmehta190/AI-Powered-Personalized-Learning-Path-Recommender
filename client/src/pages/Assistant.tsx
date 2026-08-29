import React, { useState } from 'react';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Send, User as UserIcon, Bot } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  message: string;
}

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', message: "Hi! I'm your AI learning assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', message: userMsg }]);
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      setMessages(prev => [...prev, res.data]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', message: 'Sorry, I encountered an error connecting to the server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center">
            <Bot className="mr-2 text-primary" /> AI Learning Assistant
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[80%] rounded-lg p-3 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  <div className="mr-3 mt-1 shrink-0">
                    {msg.role === 'user' ? <UserIcon size={18} /> : <Bot size={18} />}
                  </div>
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex bg-muted rounded-lg p-3 max-w-[80%]">
                  <Bot size={18} className="mr-3" />
                  <div className="text-sm">Thinking...</div>
                </div>
              </div>
            )}
          </div>
          <div className="p-4 border-t bg-card">
            <form onSubmit={sendMessage} className="flex space-x-2">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your learning path, e.g. 'What should I learn next?'"
                className="flex-1"
                disabled={loading}
              />
              <Button type="submit" disabled={loading || !input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
