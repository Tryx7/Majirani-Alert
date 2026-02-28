import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Volume2, VolumeX, Music, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const mockVideos = [
  {
    id: '1',
    user: { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', username: '@alexbeatbox' },
    thumbnail: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=600&h=800&fit=crop',
    caption: 'Beatboxing at the underground show last night! 🎤🔥',
    music: 'Original Sound - Alex Rivera',
    likes: 12453,
    comments: 892,
    shares: 1240,
    tags: ['beatbox', 'music', 'talent']
  },
  {
    id: '2',
    user: { name: 'Maya Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', username: '@mayadances' },
    thumbnail: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=600&h=800&fit=crop',
    caption: 'Contemporary dance practice 💃 New choreography coming soon!',
    music: 'Midnight City - M83',
    likes: 8921,
    comments: 567,
    shares: 890,
    tags: ['dance', 'contemporary', 'art']
  },
];

export default function TalentsScreen() {
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set());
  const [muted, setMuted] = useState(true);
  const [showComments, setShowComments] = useState(false);

  const handleLike = (videoId: string) => {
    setLikedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) newSet.delete(videoId);
      else newSet.add(videoId);
      return newSet;
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div style={{ height: '100%', overflowY: 'scroll', scrollSnapType: 'y mandatory', position: 'relative' }}>
      <motion.button style={{ position: 'fixed', top: '80px', right: '16px', width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #8B5CF6, #EC4899)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 50 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Plus size={24} />
      </motion.button>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {mockVideos.map((video) => (
          <motion.div key={video.id} style={{ height: 'calc(100vh - 140px)', minHeight: '500px', position: 'relative', scrollSnapAlign: 'start', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              <img src={video.thumbnail} alt={video.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15, 15, 26, 0.3) 0%, transparent 30%, transparent 60%, rgba(15, 15, 26, 0.8) 100%)' }} />
            </div>

            <div style={{ position: 'absolute', bottom: '100px', left: '16px', right: '100px', zIndex: 10 }}>
              <motion.div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Avatar style={{ width: '44px', height: '44px', border: '2px solid #8B5CF6' }}>
                  <AvatarImage src={video.user.avatar} />
                  <AvatarFallback>{video.user.name[0]}</AvatarFallback>
                </Avatar>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, margin: 0 }}>{video.user.name}</h3>
                  <p style={{ color: '#A0A0B0', fontSize: '13px', margin: 0 }}>{video.user.username}</p>
                </div>
                <Button size="sm" style={{ background: 'transparent', border: '1px solid #8B5CF6', color: '#8B5CF6', fontSize: '12px', padding: '6px 16px' }}>Follow</Button>
              </motion.div>

              <p style={{ color: '#fff', fontSize: '14px', lineHeight: 1.5, marginBottom: '12px' }}>{video.caption}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Music size={16} style={{ color: '#fff' }} />
                <span style={{ color: '#fff', fontSize: '13px' }}>{video.music}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {video.tags.map((tag, i) => (
                  <Badge key={i} style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#8B5CF6', fontSize: '11px', padding: '2px 8px' }}>#{tag}</Badge>
                ))}
              </div>
            </div>

            <div style={{ position: 'absolute', right: '16px', bottom: '100px', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 10 }}>
              <motion.button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }} whileTap={{ scale: 0.9 }} onClick={() => handleLike(video.id)}>
                <Heart size={32} fill={likedVideos.has(video.id) ? '#EF4444' : 'none'} style={{ color: likedVideos.has(video.id) ? '#EF4444' : '#fff' }} />
                <span style={{ fontSize: '12px' }}>{formatNumber(video.likes + (likedVideos.has(video.id) ? 1 : 0))}</span>
              </motion.button>

              <motion.button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }} whileTap={{ scale: 0.9 }} onClick={() => setShowComments(!showComments)}>
                <MessageCircle size={32} />
                <span style={{ fontSize: '12px' }}>{formatNumber(video.comments)}</span>
              </motion.button>

              <motion.button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }} whileTap={{ scale: 0.9 }}>
                <Share2 size={32} />
                <span style={{ fontSize: '12px' }}>{formatNumber(video.shares)}</span>
              </motion.button>

              <motion.button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer', marginTop: '8px', opacity: 0.7 }} whileTap={{ scale: 0.9 }} onClick={() => setMuted(!muted)}>
                {muted ? <VolumeX size={28} /> : <Volume2 size={28} />}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showComments && (
          <motion.div style={{ position: 'fixed', bottom: '80px', left: 0, right: 0, background: '#1A1A2E', borderRadius: '20px 20px 0 0', maxHeight: '60vh', zIndex: 100, padding: '16px' }} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ color: '#fff', margin: 0 }}>Comments</h3>
              <button onClick={() => setShowComments(false)} style={{ background: 'none', border: 'none', color: '#A0A0B0', fontSize: '18px' }}>✕</button>
            </div>
            <p style={{ color: '#A0A0B0' }}>Comments will appear here...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
