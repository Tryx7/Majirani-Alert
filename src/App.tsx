import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  MapPin, 
  Briefcase, 
  MessageCircle, 
  AlertTriangle,
  Search,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

// Import screens
import TalentsScreen from './screens/TalentsScreen';
import NearbyScreen from './screens/NearbyScreen';
import JobsScreen from './screens/JobsScreen';
import ChatScreen from './screens/ChatScreen';
import EmergencyScreen from './screens/EmergencyScreen';
import AuthScreen from './screens/AuthScreen';
import ProfileScreen from './screens/ProfileScreen';

// Import styles
import './App.css';

export type TabType = 'talents' | 'nearby' | 'jobs' | 'chat' | 'emergency';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('talents');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(3);
  const [unreadNotifications, _setUnreadNotifications] = useState(5);

  useEffect(() => {
    const auth = localStorage.getItem('connecthub_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuth = () => {
    setIsAuthenticated(true);
    localStorage.setItem('connecthub_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('connecthub_auth');
    setShowProfile(false);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'talents':
        return <TalentsScreen key="talents" />;
      case 'nearby':
        return <NearbyScreen key="nearby" />;
      case 'jobs':
        return <JobsScreen key="jobs" />;
      case 'chat':
        return <ChatScreen key="chat" onReadMessages={() => setUnreadMessages(0)} />;
      case 'emergency':
        return <EmergencyScreen key="emergency" />;
      default:
        return <TalentsScreen key="talents" />;
    }
  };

  const navItems: { id: TabType; icon: React.ElementType; label: string }[] = [
    { id: 'talents', icon: Home, label: 'Talents' },
    { id: 'nearby', icon: MapPin, label: 'Nearby' },
    { id: 'jobs', icon: Briefcase, label: 'Jobs' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'emergency', icon: AlertTriangle, label: 'SOS' },
  ];

  if (!isAuthenticated) {
    return <AuthScreen onAuth={handleAuth} />;
  }

  if (showProfile) {
    return <ProfileScreen onBack={() => setShowProfile(false)} onLogout={handleLogout} />;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <motion.div 
            className="logo-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="logo-icon">
              <span className="logo-gradient">CH</span>
            </div>
            <h1 className="app-title">ConnectHub</h1>
          </motion.div>
          
          <motion.div 
            className="header-actions"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button variant="ghost" size="icon" className="header-btn">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="header-btn relative">
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <Badge className="notification-badge">{unreadNotifications}</Badge>
              )}
            </Button>
            <Button variant="ghost" size="icon" className="header-btn" onClick={() => setShowProfile(true)}>
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </Button>
          </motion.div>
        </div>
      </header>

      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`screen-container ${activeTab === 'chat' ? 'no-padding' : ''}`}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="bottom-nav">
        <div className="nav-content">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isEmergency = item.id === 'emergency';
            
            return (
              <motion.button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''} ${isEmergency ? 'emergency' : ''}`}
                onClick={() => setActiveTab(item.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div className="nav-icon-wrapper" animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -4 : 0 }}>
                  <Icon className="nav-icon" />
                  {item.id === 'chat' && unreadMessages > 0 && (
                    <Badge className="nav-badge">{unreadMessages}</Badge>
                  )}
                </motion.div>
                <motion.span className="nav-label" animate={{ opacity: isActive ? 1 : 0.7, fontWeight: isActive ? 600 : 400 }}>
                  {item.label}
                </motion.span>
                {isActive && <motion.div className="nav-indicator" layoutId="navIndicator" />}
              </motion.button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;