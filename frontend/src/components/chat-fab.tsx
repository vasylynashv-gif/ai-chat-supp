"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, X, Maximize2, Minimize2 } from 'lucide-react';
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

export function ChatFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionData, setSessionData] = useState<SessionData | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chatSession');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isLoading]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    const handleBeforeUnload = () => {
      localStorage.removeItem('chatSession');
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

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
      if (response.data.sessionData) {
        localStorage.setItem('chatSession', JSON.stringify(response.data.sessionData));
      } else {
        localStorage.removeItem('chatSession');
      }
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChatClick = () => {
    if (isMobile) {
      router.push('/chat');
    } else {
      setIsOpen(true);
    }
  };

  if (!isOpen && !isMobile) {
    return (
      <Button
        onClick={handleChatClick}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  if (isMobile) {
    return (
      <Button
        onClick={handleChatClick}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Card className={`transition-all duration-300 ${
          isExpanded ? 'w-96 h-[600px]' : 'w-80 h-96'
        }`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Chat Assistant</CardTitle>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col p-3 h-[calc(100%-60px)]">
            <div className="flex-1 overflow-y-auto space-y-2 p-2 border rounded bg-muted/20 min-h-0">
              {chatMessages.length === 0 ? (
                <div className="text-center text-muted-foreground text-sm">
                  <p>👋 Hello! How can I help you today?</p>
                </div>
              ) : (
                chatMessages.map((message, index) => (
                  <div key={index}>
                    <div
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} mb-2`}
                    >
                      <div
                        className={`max-w-[80%] p-2 rounded text-xs ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </div>
                    
                    {message.treatments && (
                      <div className="flex justify-start mb-2">
                        <div className="max-w-[80%] space-y-1">
                          <div className="flex flex-wrap gap-1">
                            {message.treatments.map((treatment, idx) => (
                              <Button
                                key={idx}
                                variant="outline"
                                size="sm"
                                className="text-xs h-6"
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
                                    if (response.data.sessionData) {
                                      localStorage.setItem('chatSession', JSON.stringify(response.data.sessionData));
                                    } else {
                                      localStorage.removeItem('chatSession');
                                    }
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
                      <div className="flex justify-start mb-2">
                        <div className="max-w-[80%] space-y-1">
                          <div className="grid grid-cols-2 gap-1">
                            {message.availableDates.map((date, idx) => (
                              <Button
                                key={idx}
                                variant="outline"
                                size="sm"
                                className="text-xs h-6"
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
                                    if (response.data.sessionData) {
                                      localStorage.setItem('chatSession', JSON.stringify(response.data.sessionData));
                                    } else {
                                      localStorage.removeItem('chatSession');
                                    }
                                  } catch {
                                    toast.error('Failed to send message. Please try again.');
                                  } finally {
                                    setIsLoading(false);
                                  }
                                }}
                              >
                                {date === 'Cancel' ? date : new Date(date).toLocaleDateString()}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {message.timeSlots && (
                      <div className="flex justify-start mb-2">
                        <div className="max-w-[80%] space-y-1">
                          <div className="grid grid-cols-2 gap-1">
                            {message.timeSlots.map((slot, idx) => (
                              <Button
                                key={idx}
                                variant="outline"
                                size="sm"
                                className="text-xs h-6"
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
                                    if (response.data.sessionData) {
                                      localStorage.setItem('chatSession', JSON.stringify(response.data.sessionData));
                                    } else {
                                      localStorage.removeItem('chatSession');
                                    }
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
                  <div className="bg-muted p-2 rounded text-xs">
                    <p>Typing...</p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="flex gap-2 mt-3 flex-shrink-0">
              <Textarea
                placeholder="Type your message..."
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                className="resize-none text-sm"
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
                size="sm"
                className="self-end"
              >
                Send
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}