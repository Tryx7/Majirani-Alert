import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Navigation, Users, UserPlus, MessageCircle, 
  Filter, Search, X, Heart, Briefcase, Star 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

interface NearbyUser {
  id: string;
  name: string;
  avatar: string;
  distance: string;
  status: 'online' | 'offline';
  interests: string[];
  profession?: string;
  isFriend: boolean;
}

const mockNearbyUsers: NearbyUser[] = [
  { 
    id: '1', 
    name: 'Sarah Johnson', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 
    distance: '250m', 
    status: 'online', 
    interests: ['Music', 'Photography'], 
    profession: 'Photographer', 
    isFriend: false 
  },
  { 
    id: '2', 
    name: 'Mike Chen', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 
    distance: '500m', 
    status: 'online', 
    interests: ['Tech', 'Gaming'], 
    profession: 'Software Engineer', 
    isFriend: true 
  },
  { 
    id: '3', 
    name: 'Emma Davis', 
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', 
    distance: '1.2km', 
    status: 'offline', 
    interests: ['Art', 'Design'], 
    profession: 'UX Designer', 
    isFriend: false 
  },
  { 
    id: '4', 
    name: 'Alex Turner', 
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', 
    distance: '800m', 
    status: 'online', 
    interests: ['Sports', 'Fitness'], 
    profession: 'Personal Trainer', 
    isFriend: false 
  },
  { 
    id: '5', 
    name: 'Lisa Wang', 
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', 
    distance: '1.5km', 
    status: 'online', 
    interests: ['Food', 'Travel'], 
    profession: 'Food Blogger', 
    isFriend: true 
  },
  { 
    id: '6', 
    name: 'James Wilson', 
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', 
    distance: '300m', 
    status: 'online', 
    interests: ['Music', 'Guitar'], 
    profession: 'Musician', 
    isFriend: false 
  },
];

const filterOptions = [
  { id: 'all', label: 'Everyone', icon: Users },
  { id: 'friends', label: 'Friends', icon: Heart },
  { id: 'interests', label: 'Interests', icon: Star },
  { id: 'profession', label: 'Profession', icon: Briefcase },
];

export default function NearbyScreen() {
  const [users, setUsers] = useState<NearbyUser[]>(mockNearbyUsers);
  const [selectedUser, setSelectedUser] = useState<NearbyUser | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [radarAngle, setRadarAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setRadarAngle(prev => (prev + 2) % 360), 50);
    return () => clearInterval(interval);
  }, []);

  const filteredUsers = users.filter(user => {
    if (activeFilter === 'friends' && !user.isFriend) return false;
    if (searchQuery && !user.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleConnect = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, isFriend: !user.isFriend } : user
    ));
  };

  const getStatusColor = (status: string) => status === 'online' ? '#10B981' : '#6B7280';

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Map View */}
      <div style={{ 
        height: '45%', 
        position: 'relative', 
        overflow: 'hidden', 
        background: 'linear-gradient(180deg, #0F0F1A 0%, #1A1A2E 100%)' 
      }}>
        <svg style={{ width: '100%', height: '100%', opacity: 0.5 }} viewBox="0 0 400 400">
          {Array.from({ length: 20 }).map((_, i) => (
            <g key={i}>
              <line 
                x1={i * 20} 
                y1="0" 
                x2={i * 20} 
                y2="400" 
                stroke="rgba(139, 92, 246, 0.1)" 
                strokeWidth="1" 
              />
              <line 
                x1="0" 
                y1={i * 20} 
                x2="400" 
                y2={i * 20} 
                stroke="rgba(139, 92, 246, 0.1)" 
                strokeWidth="1" 
              />
            </g>
          ))}
        </svg>
        
        {/* Radar */}
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          width: '200px', 
          height: '200px' 
        }}>
          <motion.div 
            style={{ 
              position: 'absolute', 
              inset: 0, 
              background: 'conic-gradient(from 0deg, transparent 0deg, rgba(139, 92, 246, 0.3) 30deg, transparent 60deg)', 
              borderRadius: '50%', 
              transform: `rotate(${radarAngle}deg)` 
            }} 
          />
          {[60, 120, 180].map((size, i) => (
            <div 
              key={i} 
              style={{ 
                position: 'absolute', 
                width: size, 
                height: size, 
                border: '1px solid rgba(139, 92, 246, 0.2)', 
                borderRadius: '50%', 
                top: '50%', 
                left: '50%', 
                transform: 'translate(-50%, -50%)' 
              }} 
            />
          ))}
        </div>
        
        {/* Current User */}
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          zIndex: 10 
        }}>
          <motion.div 
            style={{ 
              position: 'absolute', 
              inset: '-20px', 
              border: '2px solid #8B5CF6', 
              borderRadius: '50%' 
            }} 
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} 
            transition={{ duration: 2, repeat: Infinity }} 
          />
          <div style={{ 
            width: '40px', 
            height: '40px', 
            background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <Navigation size={20} color="#fff" />
          </div>
        </div>
        
        {/* User Markers */}
        {filteredUsers.map((user, index) => (
          <motion.div 
            key={user.id} 
            style={{ 
              position: 'absolute', 
              left: `${20 + (index % 3) * 25}%`, 
              top: `${20 + Math.floor(index / 3) * 30}%`, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              cursor: 'pointer', 
              zIndex: 5 
            }} 
            initial={{ scale: 0, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ delay: index * 0.1, type: 'spring' }} 
            onClick={() => setSelectedUser(user)}
          >
            <motion.div 
              style={{ 
                position: 'absolute', 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                opacity: 0.5, 
                backgroundColor: getStatusColor(user.status) 
              }} 
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }} 
              transition={{ duration: 2, repeat: Infinity }} 
            />
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              border: `3px solid ${getStatusColor(user.status)}`, 
              overflow: 'hidden' 
            }}>
              <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ 
              marginTop: '4px', 
              background: 'rgba(0, 0, 0, 0.7)', 
              color: '#fff', 
              fontSize: '10px', 
              padding: '2px 8px', 
              borderRadius: '10px' 
            }}>
              {user.distance}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Search Bar */}
      <motion.div 
        style={{ 
          display: 'flex', 
          gap: '8px', 
          padding: '12px 16px', 
          background: '#1A1A2E', 
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)' 
        }} 
        initial={{ y: -50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.3 }}
      >
        <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', color: '#A0A0B0' }} />
          <Input 
            type="text" 
            placeholder="Search people nearby..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            style={{ 
              background: 'rgba(15, 15, 26, 0.6)', 
              border: '1px solid rgba(255, 255, 255, 0.1)', 
              borderRadius: '12px', 
              padding: '12px 12px 12px 40px', 
              color: '#fff', 
              fontSize: '14px', 
              width: '100%' 
            }} 
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')} 
              style={{ 
                position: 'absolute', 
                right: '12px', 
                background: 'none', 
                border: 'none', 
                color: '#A0A0B0' 
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setShowFilters(!showFilters)} 
          style={{ 
            color: showFilters ? '#8B5CF6' : '#A0A0B0', 
            background: showFilters ? 'rgba(139, 92, 246, 0.1)' : 'rgba(15, 15, 26, 0.6)', 
            border: '1px solid rgba(255, 255, 255, 0.1)', 
            borderRadius: '12px' 
          }}
        >
          <Filter size={20} />
        </Button>
      </motion.div>
      
      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            style={{ 
              display: 'flex', 
              gap: '8px', 
              padding: '0 16px 12px', 
              background: '#1A1A2E', 
              overflowX: 'auto' 
            }} 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: 'auto', opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
          >
            {filterOptions.map((option) => {
              const Icon = option.icon;
              return (
                <motion.button 
                  key={option.id} 
                  onClick={() => setActiveFilter(option.id)} 
                  whileTap={{ scale: 0.95 }} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    padding: '8px 14px', 
                    background: activeFilter === option.id 
                      ? 'linear-gradient(135deg, #8B5CF6, #3B82F6)' 
                      : 'rgba(15, 15, 26, 0.6)', 
                    border: '1px solid rgba(255, 255, 255, 0.1)', 
                    borderRadius: '20px', 
                    color: activeFilter === option.id ? '#fff' : '#A0A0B0', 
                    fontSize: '13px', 
                    cursor: 'pointer', 
                    whiteSpace: 'nowrap' 
                  }}
                >
                  <Icon size={14} />
                  {option.label}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Users List */}
      <div style={{ flex: 1, overflowY: 'auto', background: '#0F0F1A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px' }}>
          <h3 style={{ color: '#fff', fontSize: '18px', margin: 0 }}>People Nearby</h3>
          <Badge style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#8B5CF6' }}>
            {filteredUsers.length}
          </Badge>
        </div>
        <div style={{ padding: '0 16px 16px' }}>
          {filteredUsers.map((user, index) => (
            <motion.div 
              key={user.id} 
              onClick={() => setSelectedUser(user)} 
              initial={{ x: -50, opacity: 0 }} 
              animate={{ x: 0, opacity: 1 }} 
              transition={{ delay: index * 0.1 }} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '12px', 
                background: 'rgba(26, 26, 46, 0.6)', 
                border: '1px solid rgba(255, 255, 255, 0.05)', 
                borderRadius: '16px', 
                marginBottom: '8px', 
                cursor: 'pointer' 
              }}
            >
              <div style={{ position: 'relative' }}>
                <Avatar style={{ width: '50px', height: '50px' }}>
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                <div style={{ 
                  position: 'absolute', 
                  bottom: '2px', 
                  right: '2px', 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  background: getStatusColor(user.status), 
                  border: '2px solid #1A1A2E' 
                }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, margin: '0 0 4px 0' }}>
                  {user.name}
                </h4>
                <p style={{ color: '#A0A0B0', fontSize: '12px', margin: '0 0 6px 0' }}>
                  {user.profession}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {user.interests.map((interest, i) => (
                    <span 
                      key={i} 
                      style={{ 
                        fontSize: '10px', 
                        padding: '2px 8px', 
                        background: 'rgba(139, 92, 246, 0.15)', 
                        color: '#8B5CF6', 
                        borderRadius: '10px' 
                      }}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#A0A0B0', fontSize: '12px' }}>
                  <MapPin size={12} />
                  {user.distance}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <motion.button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      handleConnect(user.id); 
                    }} 
                    whileTap={{ scale: 0.9 }} 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: '10px', 
                      border: 'none', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      background: user.isFriend ? '#8B5CF6' : 'rgba(139, 92, 246, 0.2)', 
                      color: user.isFriend ? '#fff' : '#8B5CF6', 
                      cursor: 'pointer' 
                    }}
                  >
                    {user.isFriend ? <Heart size={18} fill="currentColor" /> : <UserPlus size={18} />}
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.9 }} 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: '10px', 
                      border: 'none', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      background: 'rgba(6, 182, 212, 0.2)', 
                      color: '#06B6D4', 
                      cursor: 'pointer' 
                    }}
                  >
                    <MessageCircle size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* User Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div 
            onClick={() => setSelectedUser(null)} 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            style={{ 
              position: 'fixed', 
              inset: 0, 
              background: 'rgba(0, 0, 0, 0.7)', 
              zIndex: 100, 
              display: 'flex', 
              alignItems: 'flex-end' 
            }}
          >
            <motion.div 
              onClick={(e) => e.stopPropagation()} 
              initial={{ y: '100%' }} 
              animate={{ y: 0 }} 
              exit={{ y: '100%' }} 
              transition={{ type: 'spring', damping: 25, stiffness: 300 }} 
              style={{ 
                width: '100%', 
                background: '#1A1A2E', 
                borderRadius: '24px 24px 0 0', 
                padding: '24px', 
                position: 'relative' 
              }}
            >
              <div style={{ 
                width: '40px', 
                height: '4px', 
                background: 'rgba(255, 255, 255, 0.2)', 
                borderRadius: '2px', 
                margin: '0 auto 20px' 
              }} />
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <Avatar style={{ width: '80px', height: '80px', margin: '0 auto 12px' }}>
                  <AvatarImage src={selectedUser.avatar} />
                  <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                </Avatar>
                <h3 style={{ color: '#fff', fontSize: '22px', margin: '0 0 4px 0' }}>
                  {selectedUser.name}
                </h3>
                <p style={{ color: '#A0A0B0', fontSize: '14px', margin: '0 0 8px 0' }}>
                  {selectedUser.profession}
                </p>
                <div style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '4px', 
                  color: '#8B5CF6', 
                  fontSize: '13px', 
                  background: 'rgba(139, 92, 246, 0.1)', 
                  padding: '4px 12px', 
                  borderRadius: '12px' 
                }}>
                  <MapPin size={14} />
                  {selectedUser.distance} away
                </div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ color: '#fff', fontSize: '14px', margin: '0 0 12px 0' }}>Interests</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {selectedUser.interests.map((interest, i) => (
                    <Badge 
                      key={i} 
                      style={{ 
                        background: 'rgba(139, 92, 246, 0.15)', 
                        color: '#8B5CF6', 
                        fontSize: '12px', 
                        padding: '6px 14px' 
                      }}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <Button 
                  onClick={() => handleConnect(selectedUser.id)} 
                  style={{ 
                    flex: 1, 
                    padding: '14px', 
                    borderRadius: '12px', 
                    border: 'none', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: '8px', 
                    fontSize: '15px', 
                    fontWeight: 600, 
                    background: selectedUser.isFriend 
                      ? 'rgba(139, 92, 246, 0.2)' 
                      : 'linear-gradient(135deg, #8B5CF6, #3B82F6)', 
                    color: selectedUser.isFriend ? '#8B5CF6' : '#fff' 
                  }}
                >
                  {selectedUser.isFriend ? (
                    <>
                      <Heart size={18} fill="currentColor" /> Friends
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} /> Connect
                    </>
                  )}
                </Button>
                <Button 
                  style={{ 
                    flex: 1, 
                    padding: '14px', 
                    borderRadius: '12px', 
                    border: 'none', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: '8px', 
                    fontSize: '15px', 
                    fontWeight: 600, 
                    background: 'rgba(6, 182, 212, 0.2)', 
                    color: '#06B6D4' 
                  }}
                >
                  <MessageCircle size={18} /> Message
                </Button>
              </div>
              <button 
                onClick={() => setSelectedUser(null)} 
                style={{ 
                  position: 'absolute', 
                  top: '16px', 
                  right: '16px', 
                  background: 'none', 
                  border: 'none', 
                  color: '#A0A0B0', 
                  cursor: 'pointer', 
                  padding: '8px' 
                }}
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}