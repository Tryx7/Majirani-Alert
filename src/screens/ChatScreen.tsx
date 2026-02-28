import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MoreVertical, Phone, Video, Send, 
  Image as ImageIcon, Smile, Paperclip, CheckCheck,
  ArrowLeft, Plus, Camera, Mic
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'them';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'voice';
  mediaUrl?: string;
}

interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  isTyping?: boolean;
}

const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    lastMessage: 'Are we still meeting tomorrow?',
    timestamp: '2m ago',
    unreadCount: 2,
    isOnline: true,
    isTyping: false
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    lastMessage: 'The project looks great! 🎉',
    timestamp: '1h ago',
    unreadCount: 0,
    isOnline: true,
    isTyping: false
  },
  {
    id: '3',
    name: 'Design Team',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    lastMessage: 'Emma: I uploaded the new mockups',
    timestamp: '3h ago',
    unreadCount: 5,
    isOnline: false,
    isTyping: false
  },
  {
    id: '4',
    name: 'Emma Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    lastMessage: 'Thanks for the help!',
    timestamp: 'Yesterday',
    unreadCount: 0,
    isOnline: false,
    isTyping: false
  },
  {
    id: '5',
    name: 'Alex Turner',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    lastMessage: 'Check out this video I found',
    timestamp: '2d ago',
    unreadCount: 0,
    isOnline: true,
    isTyping: false
  }
];

const mockMessages: Record<string, Message[]> = {
  '1': [
    { id: '1', text: 'Hey! How are you doing?', sender: 'them', timestamp: '10:30 AM', status: 'read', type: 'text' },
    { id: '2', text: 'I am great! Just finished the design work.', sender: 'me', timestamp: '10:32 AM', status: 'read', type: 'text' },
    { id: '3', text: 'That is awesome! Can you share it with me?', sender: 'them', timestamp: '10:33 AM', status: 'read', type: 'text' },
    { id: '4', text: 'Sure, sending it right now', sender: 'me', timestamp: '10:35 AM', status: 'read', type: 'text' },
    { id: '5', text: 'Are we still meeting tomorrow?', sender: 'them', timestamp: '2m ago', status: 'delivered', type: 'text' },
    { id: '6', text: 'I need to discuss the new project details', sender: 'them', timestamp: '2m ago', status: 'delivered', type: 'text' }
  ]
};

interface ChatScreenProps {
  onReadMessages?: () => void;
}

export default function ChatScreen({ onReadMessages }: ChatScreenProps) {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [chats, setChats] = useState<Chat[]>(mockChats);
  const [messages, setMessages] = useState<Record<string, Message[]>>(mockMessages);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedChat]);

  useEffect(() => {
    if (selectedChat && onReadMessages) {
      onReadMessages();
    }
  }, [selectedChat, onReadMessages]);

  const handleSend = () => {
    if (!inputText.trim() || !selectedChat) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'text'
    };

    setMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage]
    }));

    setInputText('');
    
    // Simulate reply
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Thanks for your message! I will get back to you soon.',
        sender: 'them',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
        type: 'text'
      };
      setMessages(prev => ({
        ...prev,
        [selectedChat.id]: [...(prev[selectedChat.id] || []), reply]
      }));
    }, 2000);
  };

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentMessages = selectedChat ? messages[selectedChat.id] || [] : [];

  return (
    <div style={{ 
      height: '100%',
      display: 'flex', 
      background: '#0F0F1A',
      overflow: 'hidden'
    }}>
      {/* Chat List */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ 
          width: selectedChat ? '0' : '100%', 
          maxWidth: selectedChat ? '0' : '400px',
          display: 'flex', 
          flexDirection: 'column',
          borderRight: '1px solid rgba(255, 255, 255, 0.05)',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          height: '100%'
        }}
      >
        {/* Header */}
        <div style={{ 
          padding: '16px', 
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          background: '#0F0F1A',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 700 }}>Messages</h1>
            <Button variant="ghost" size="icon" style={{ color: '#fff' }}>
              <Plus size={24} />
            </Button>
          </div>
          
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#A0A0B0' }} />
            <Input 
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                background: 'rgba(26, 26, 46, 0.6)', 
                border: '1px solid rgba(255, 255, 255, 0.1)', 
                borderRadius: '12px', 
                padding: '12px 12px 12px 40px', 
                color: '#fff', 
                width: '100%' 
              }}
            />
          </div>
        </div>

        {/* Chat Items */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedChat(chat)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px',
                cursor: 'pointer',
                background: selectedChat?.id === chat.id ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                borderBottom: '1px solid rgba(255, 255, 255, 0.03)'
              }}
            >
              <div style={{ position: 'relative' }}>
                <Avatar style={{ width: '48px', height: '48px' }}>
                  <AvatarImage src={chat.avatar} />
                  <AvatarFallback>{chat.name[0]}</AvatarFallback>
                </Avatar>
                {chat.isOnline && (
                  <div style={{ 
                    position: 'absolute', 
                    bottom: '2px', 
                    right: '2px', 
                    width: '12px', 
                    height: '12px', 
                    background: '#10B981', 
                    borderRadius: '50%', 
                    border: '2px solid #0F0F1A' 
                  }} />
                )}
              </div>
              
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, margin: 0 }}>{chat.name}</h3>
                  <span style={{ color: '#A0A0B0', fontSize: '12px' }}>{chat.timestamp}</span>
                </div>
                <p style={{ 
                  color: chat.unreadCount > 0 ? '#fff' : '#A0A0B0', 
                  fontSize: '13px', 
                  margin: 0,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  fontWeight: chat.unreadCount > 0 ? 500 : 400
                }}>
                  {chat.isTyping ? (
                    <span style={{ color: '#8B5CF6' }}>typing...</span>
                  ) : (
                    chat.lastMessage
                  )}
                </p>
              </div>
              
              {chat.unreadCount > 0 && (
                <Badge style={{ 
                  background: '#8B5CF6', 
                  color: '#fff', 
                  minWidth: '20px', 
                  height: '20px', 
                  padding: '0 6px',
                  fontSize: '11px'
                }}>
                  {chat.unreadCount}
                </Badge>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Chat Detail */}
      <AnimatePresence mode="wait">
        {selectedChat ? (
          <motion.div
            key="chat-detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            style={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              width: '100%',
              height: '100%',
              overflow: 'hidden'
            }}
          >
            {/* Chat Header */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              padding: '12px 16px',
              background: 'rgba(26, 26, 46, 0.8)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Button variant="ghost" size="icon" onClick={() => setSelectedChat(null)} style={{ color: '#fff' }}>
                  <ArrowLeft size={24} />
                </Button>
                <div style={{ position: 'relative' }}>
                  <Avatar style={{ width: '40px', height: '40px' }}>
                    <AvatarImage src={selectedChat.avatar} />
                    <AvatarFallback>{selectedChat.name[0]}</AvatarFallback>
                  </Avatar>
                  {selectedChat.isOnline && (
                    <div style={{ 
                      position: 'absolute', 
                      bottom: '0', 
                      right: '0', 
                      width: '10px', 
                      height: '10px', 
                      background: '#10B981', 
                      borderRadius: '50%', 
                      border: '2px solid #1A1A2E' 
                    }} />
                  )}
                </div>
                <div>
                  <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, margin: 0 }}>{selectedChat.name}</h3>
                  <p style={{ color: selectedChat.isOnline ? '#10B981' : '#A0A0B0', fontSize: '12px', margin: 0 }}>
                    {selectedChat.isOnline ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button variant="ghost" size="icon" style={{ color: '#fff' }}>
                  <Phone size={20} />
                </Button>
                <Button variant="ghost" size="icon" style={{ color: '#fff' }}>
                  <Video size={20} />
                </Button>
                <Button variant="ghost" size="icon" style={{ color: '#fff' }}>
                  <MoreVertical size={20} />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div style={{ 
              flex: 1, 
              overflowY: 'auto', 
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <span style={{ 
                  background: 'rgba(255, 255, 255, 0.05)', 
                  color: '#A0A0B0', 
                  fontSize: '12px', 
                  padding: '4px 12px', 
                  borderRadius: '12px' 
                }}>
                  Today
                </span>
              </div>
              
              {currentMessages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{
                    display: 'flex',
                    justifyContent: message.sender === 'me' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-end',
                    gap: '8px'
                  }}
                >
                  {message.sender === 'them' && (
                    <Avatar style={{ width: '28px', height: '28px' }}>
                      <AvatarImage src={selectedChat.avatar} />
                      <AvatarFallback>{selectedChat.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div style={{ 
                    maxWidth: '70%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: message.sender === 'me' ? 'flex-end' : 'flex-start'
                  }}>
                    <div style={{ 
                      background: message.sender === 'me' 
                        ? 'linear-gradient(135deg, #8B5CF6, #3B82F6)' 
                        : 'rgba(255, 255, 255, 0.08)',
                      padding: '12px 16px',
                      borderRadius: message.sender === 'me' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                      color: '#fff',
                      fontSize: '14px',
                      lineHeight: 1.4,
                      wordBreak: 'break-word'
                    }}>
                      {message.text}
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '4px', 
                      marginTop: '4px',
                      color: '#6B6B7B',
                      fontSize: '11px'
                    }}>
                      {message.timestamp}
                      {message.sender === 'me' && (
                        <CheckCheck size={14} color={message.status === 'read' ? '#3B82F6' : '#6B6B7B'} />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area - Flush against bottom */}
            <div style={{ 
              padding: '8px 16px', 
              background: '#1A1A2E',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              flexShrink: 0
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                background: 'rgba(15, 15, 26, 0.8)',
                borderRadius: '24px',
                padding: '6px 6px 6px 16px'
              }}>
                <Button variant="ghost" size="icon" style={{ color: '#A0A0B0', padding: '6px' }}>
                  <Paperclip size={20} />
                </Button>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    fontSize: '15px',
                    outline: 'none',
                    padding: '8px 0'
                  }}
                />
                <Button variant="ghost" size="icon" style={{ color: '#A0A0B0', padding: '6px' }}>
                  <Camera size={20} />
                </Button>
                <Button variant="ghost" size="icon" style={{ color: '#A0A0B0', padding: '6px' }}>
                  <Mic size={20} />
                </Button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSend}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    cursor: inputText.trim() ? 'pointer' : 'not-allowed',
                    opacity: inputText.trim() ? 1 : 0.5
                  }}
                >
                  <Send size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#A0A0B0',
              padding: '40px'
            }}
          >
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'rgba(139, 92, 246, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px'
            }}>
              <Send size={48} color="#8B5CF6" />
            </div>
            <h3 style={{ color: '#fff', fontSize: '20px', marginBottom: '8px' }}>Select a conversation</h3>
            <p style={{ textAlign: 'center', maxWidth: '300px' }}>
              Choose a chat from the list to start messaging or create a new conversation.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}