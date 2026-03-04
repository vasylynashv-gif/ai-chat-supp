"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import { api, apiEndpoints } from '@/lib/api';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  treatments?: string[];
  availableDates?: string[];
  timeSlots?: string[];
}

interface SessionData {
  bookingFlow?: boolean;
  step?: string;
  phone?: string;
  customerId?: string;
  customerName?: string;
  treatment?: string;
  date?: string;
}

export default function ChatPage() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const router = useRouter();

  const sendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage: ChatMessage = { role: 'user', content: currentMessage };
    setChatMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsLoading(true);

    try {
      const response = await api.post(apiEndpoints.aiChat, {
        message: currentMessage,
        sessionData
      });
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.data.response,
        treatments: response.data.treatments,
        availableDates: response.data.availableDates,
        timeSlots: response.data.timeSlots
      };
      setChatMessages(prev => [...prev, assistantMessage]);
      setSessionData(response.data.sessionData);
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b p-4 flex justify-between items-center">
        <h1 className="text-lg font-semibold">Chat Assistant</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
        >
          <X className="h-5 w-5" />
        </Button>
      </header>

      <div className="flex-1 flex flex-col p-4">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 border rounded-lg bg-muted/20">
          {chatMessages.length === 0 ? (
            <div className="text-center text-muted-foreground">
              <p>👋 Hello! I&apos;m here to help you with any questions about our clinic.</p>
              <p className="text-sm mt-2">Try asking about our services, doctors, or appointment booking!</p>
            </div>
          ) : (
            chatMessages.map((message, index) => (
              <div key={index}>
                <div
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} mb-3`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
                
                {message.treatments && (
                  <div className="flex justify-start mb-3">
                    <div className="max-w-[80%] space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        {message.treatments.map((treatment, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            onClick={async () => {
                              const userMessage: ChatMessage = { role: 'user', content: treatment };
                              setChatMessages(prev => [...prev, userMessage]);
                              setIsLoading(true);
                              try {
                                const response = await api.post(apiEndpoints.aiChat, {
                                  message: treatment,
                                  sessionData
                                });
                                const assistantMessage: ChatMessage = {
                                  role: 'assistant',
                                  content: response.data.response,
                                  treatments: response.data.treatments,
                                  availableDates: response.data.availableDates,
                                  timeSlots: response.data.timeSlots
                                };
                                setChatMessages(prev => [...prev, assistantMessage]);
                                setSessionData(response.data.sessionData);
                              } catch {
                                toast.error('Failed to send message. Please try again.');
                              } finally {
                                setIsLoading(false);
                              }
                            }}
                          >
                            {treatment}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                
                {message.availableDates && (
                  <div className="flex justify-start mb-3">
                    <div className="max-w-[80%] space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        {message.availableDates.slice(0, 8).map((date, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            onClick={async () => {
                              const userMessage: ChatMessage = { role: 'user', content: date };
                              setChatMessages(prev => [...prev, userMessage]);
                              setIsLoading(true);
                              try {
                                const response = await api.post(apiEndpoints.aiChat, {
                                  message: date,
                                  sessionData
                                });
                                const assistantMessage: ChatMessage = {
                                  role: 'assistant',
                                  content: response.data.response,
                                  treatments: response.data.treatments,
                                  availableDates: response.data.availableDates,
                                  timeSlots: response.data.timeSlots
                                };
                                setChatMessages(prev => [...prev, assistantMessage]);
                                setSessionData(response.data.sessionData);
                              } catch {
                                toast.error('Failed to send message. Please try again.');
                              } finally {
                                setIsLoading(false);
                              }
                            }}
                          >
                            {new Date(date).toLocaleDateString()}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                
                {message.timeSlots && (
                  <div className="flex justify-start mb-3">
                    <div className="max-w-[80%] space-y-2">
                      <div className="grid grid-cols-3 gap-2">
                        {message.timeSlots.map((slot, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            onClick={async () => {
                              const userMessage: ChatMessage = { role: 'user', content: slot };
                              setChatMessages(prev => [...prev, userMessage]);
                              setIsLoading(true);
                              try {
                                const response = await api.post(apiEndpoints.aiChat, {
                                  message: slot,
                                  sessionData
                                });
                                const assistantMessage: ChatMessage = {
                                  role: 'assistant',
                                  content: response.data.response,
                                  treatments: response.data.treatments,
                                  availableDates: response.data.availableDates,
                                  timeSlots: response.data.timeSlots
                                };
                                setChatMessages(prev => [...prev, assistantMessage]);
                                setSessionData(response.data.sessionData);
                              } catch {
                                toast.error('Failed to send message. Please try again.');
                              } finally {
                                setIsLoading(false);
                              }
                            }}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm">Typing...</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Textarea
            placeholder="Type your message here..."
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            className="resize-none"
            rows={2}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />
          <Button 
            onClick={sendMessage}
            disabled={isLoading || !currentMessage.trim()}
            className="self-end"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}