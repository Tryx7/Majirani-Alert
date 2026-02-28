import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Settings, Edit2, MapPin, Link as LinkIcon, Calendar, Briefcase, Bookmark, Grid3X3, Clapperboard, LogOut, ChevronRight, Shield, Bell, Moon, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

interface ProfileScreenProps {
  onBack: () => void;
  onLogout: () => void;
}

const stats = [
  { label: 'Posts', value: 128 },
  { label: 'Followers', value: '12.5K' },
  { label: 'Following', value: 892 },
];

const tabs = [
  { id: 'posts', icon: Grid3X3, label: 'Posts' },
  { id: 'videos', icon: Clapperboard, label: 'Videos' },
  { id: 'saved', icon: Bookmark, label: 'Saved' },
];

const menuItems = [
  { icon: Settings, label: 'Settings', badge: null },
  { icon: Shield, label: 'Privacy & Security', badge: null },
  { icon: Bell, label: 'Notifications', badge: '3' },
  { icon: Moon, label: 'Dark Mode', badge: null, toggle: true },
  { icon: Globe, label: 'Language', badge: 'English' },
];

export default function ProfileScreen({ onBack, onLogout }: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState('posts');
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="profile-screen">
      <div className="profile-header">
        <Button variant="ghost" size="icon" className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </Button>
        <h2>Profile</h2>
        <Button variant="ghost" size="icon">
          <Settings size={22} />
        </Button>
      </div>

      <div className="profile-content">
        <motion.div className="profile-info-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="cover-image">
            <img src="https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=300&fit=crop" alt="Cover" />
            <div className="cover-overlay" />
          </div>

          <div className="profile-avatar-section">
            <motion.div className="avatar-wrapper" whileHover={{ scale: 1.02 }}>
              <Avatar className="profile-avatar">
                <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <button className="edit-avatar-btn"><Edit2 size={14} /></button>
            </motion.div>
            <Button className="edit-profile-btn" size="sm"><Edit2 size={14} /> Edit Profile</Button>
          </div>

          <div className="user-details">
            <h1 className="user-name">John Doe</h1>
            <p className="user-handle">@johndoe</p>
            <div className="user-bio">
              🎨 Designer | 📸 Photographer | 🌍 Traveler<br />Creating beautiful experiences one pixel at a time ✨
            </div>

            <div className="user-meta">
              <span><Briefcase size={14} /> Product Designer</span>
              <span><MapPin size={14} /> San Francisco, CA</span>
              <span><LinkIcon size={14} /> johndoe.com</span>
              <span><Calendar size={14} /> Joined March 2023</span>
            </div>

            <div className="user-stats">
              {stats.map((stat, index) => (
                <motion.div key={stat.label} className="stat-item" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="profile-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button key={tab.id} className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)} whileTap={{ scale: 0.95 }}>
                <Icon size={18} /><span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div className="tab-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {activeTab === 'posts' && (
            <div className="posts-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div key={i} className="post-item" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.02 }}>
                  <img src={`https://images.unsplash.com/photo-${['1618005182384-a83a8bd57fbe','1561214115-f2f134cc4912','1558591714-484b8dc5bde3','1541701494587-cb58502866ab','1579783902614-a3fb3927b6a5','1550684848-fac1c5b4e853'][i]}?w=300&h=300&fit=crop`} alt={`Post ${i + 1}`} />
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="videos-grid">
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div key={i} className="video-item" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                  <div className="video-thumbnail">
                    <img src={`https://images.unsplash.com/photo-${['1516280440614-6697288d5d38','1493225255756-d9584f8606e8','1508700929628-666bc8bd84ea','1514525253161-7a46d19cd819'][i]}?w=400&h=500&fit=crop`} alt={`Video ${i + 1}`} />
                    <div className="video-overlay"><Clapperboard size={24} /><span>{(i + 1) * 12}K views</span></div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="saved-empty"><Bookmark size={48} /><p>No saved items yet</p><span>Items you save will appear here</span></div>
          )}
        </motion.div>

        <motion.div className="menu-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3>Settings</h3>
          <div className="menu-list">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.label} className="menu-item" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + index * 0.05 }}>
                  <div className="menu-item-left"><div className="menu-icon"><Icon size={18} /></div><span>{item.label}</span></div>
                  <div className="menu-item-right">
                    {item.badge && <Badge className="menu-badge">{item.badge}</Badge>}
                    {item.toggle ? <Switch checked={darkMode} onCheckedChange={setDarkMode} /> : <ChevronRight size={18} className="chevron" />}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <Button className="logout-btn" onClick={onLogout}><LogOut size={18} /> Log Out</Button>
        </motion.div>
      </div>

      <style>{`
        .profile-screen { height: 100%; overflow-y: auto; background: var(--bg-dark); }
        .profile-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: var(--surface-dark); border-bottom: 1px solid rgba(255,255,255,0.05); position: sticky; top: 0; z-index: 10; }
        .profile-header h2 { color: #fff; font-size: 18px; font-weight: 600; margin: 0; }
        .back-btn, .profile-header button:last-child { color: #fff !important; }
        .profile-content { padding-bottom: 100px; }
        .profile-info-section { position: relative; }
        .cover-image { height: 150px; position: relative; overflow: hidden; }
        .cover-image img { width: 100%; height: 100%; object-fit: cover; }
        .cover-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 0%, var(--surface-dark) 100%); }
        .profile-avatar-section { display: flex; align-items: flex-end; justify-content: space-between; padding: 0 16px; margin-top: -50px; position: relative; z-index: 1; }
        .avatar-wrapper { position: relative; }
        .profile-avatar { width: 100px; height: 100px; border: 4px solid var(--surface-dark); }
        .edit-avatar-btn { position: absolute; bottom: 4px; right: 4px; width: 28px; height: 28px; border-radius: 50%; background: #8B5CF6; border: 2px solid var(--surface-dark); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .edit-profile-btn { background: rgba(139,92,246,0.2) !important; color: #8B5CF6 !important; border: none !important; display: flex; align-items: center; gap: 6px; font-size: 13px; }
        .user-details { padding: 16px; }
        .user-name { color: #fff; font-size: 22px; font-weight: 700; margin: 0 0 4px 0; }
        .user-handle { color: #8B5CF6; font-size: 14px; margin: 0 0 12px 0; }
        .user-bio { color: #E0E0E0; font-size: 14px; line-height: 1.6; margin-bottom: 12px; }
        .user-meta { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
        .user-meta span { display: flex; align-items: center; gap: 6px; color: #A0A0B0; font-size: 13px; }
        .user-meta svg { color: #6B6B7B; }
        .user-stats { display: flex; gap: 24px; padding: 16px; background: rgba(255,255,255,0.03); border-radius: 16px; }
        .stat-item { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .stat-value { color: #fff; font-size: 18px; font-weight: 700; }
        .stat-label { color: #A0A0B0; font-size: 12px; }
        .profile-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,0.05); margin-top: 20px; }
        .tab-btn { flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 14px; background: none; border: none; border-bottom: 2px solid transparent; color: #A0A0B0; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s ease; }
        .tab-btn.active { color: #8B5CF6; border-bottom-color: #8B5CF6; }
        .tab-content { padding: 16px; min-height: 200px; }
        .posts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
        .post-item { aspect-ratio: 1; overflow: hidden; border-radius: 4px; cursor: pointer; }
        .post-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
        .post-item:hover img { transform: scale(1.05); }
        .videos-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .video-item { aspect-ratio: 3/4; border-radius: 12px; overflow: hidden; }
        .video-thumbnail { position: relative; width: 100%; height: 100%; }
        .video-thumbnail img { width: 100%; height: 100%; object-fit: cover; }
        .video-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.4); display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; gap: 8px; }
        .video-overlay span { font-size: 12px; }
        .saved-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 20px; color: #6B6B7B; }
        .saved-empty svg { margin-bottom: 16px; opacity: 0.5; }
        .saved-empty p { color: #A0A0B0; font-size: 16px; margin: 0 0 4px 0; }
        .saved-empty span { font-size: 13px; }
        .menu-section { padding: 20px 16px; }
        .menu-section h3 { color: #fff; font-size: 16px; font-weight: 600; margin: 0 0 16px 0; }
        .menu-list { display: flex; flex-direction: column; gap: 4px; }
        .menu-item { display: flex; align-items: center; justify-content: space-between; padding: 14px; background: rgba(255,255,255,0.03); border-radius: 12px; cursor: pointer; transition: all 0.2s ease; }
        .menu-item:hover { background: rgba(255,255,255,0.05); }
        .menu-item-left { display: flex; align-items: center; gap: 12px; }
        .menu-icon { width: 36px; height: 36px; border-radius: 10px; background: rgba(139,92,246,0.15); display: flex; align-items: center; justify-content: center; color: #8B5CF6; }
        .menu-item-left span { color: #fff; font-size: 14px; font-weight: 500; }
        .menu-item-right { display: flex; align-items: center; gap: 12px; }
        .menu-badge { background: #EF4444 !important; color: #fff !important; font-size: 11px; min-width: 20px; height: 20px; padding: 0 6px; }
        .chevron { color: #6B6B7B; }
        .logout-btn { width: calc(100% - 32px); margin: 0 16px 20px; padding: 14px !important; background: rgba(239,68,68,0.1) !important; color: #EF4444 !important; border: 1px solid rgba(239,68,68,0.2) !important; border-radius: 12px !important; font-size: 15px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; }
        .logout-btn:hover { background: rgba(239,68,68,0.2) !important; }
      `}</style>
    </div>
  );
}
