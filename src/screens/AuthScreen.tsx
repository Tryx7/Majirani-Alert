import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

interface AuthScreenProps {
  onAuth: () => void;
}

export default function AuthScreen({ onAuth }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    onAuth();
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '20px', background: '#0F0F1A' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, background: 'radial-gradient(ellipse at 20% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)' }} />
      
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '400px' }}>
        <motion.div style={{ textAlign: 'center', marginBottom: '40px' }} initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}>
          <motion.div style={{ width: '80px', height: '80px', margin: '0 auto 20px', background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)' }}>
            <Sparkles style={{ position: 'absolute', top: '-8px', right: '-8px', width: '24px', height: '24px', color: '#FFD700' }} />
            <span style={{ fontSize: '28px', fontWeight: 700, color: '#fff' }}>CH</span>
          </motion.div>
          <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>ConnectHub</h1>
          <p style={{ color: '#A0A0B0', fontSize: '16px' }}>{isLogin ? 'Welcome back!' : 'Join our community'}</p>
        </motion.div>

        <motion.div style={{ background: 'rgba(26, 26, 46, 0.6)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '24px', padding: '32px' }} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {!isLogin && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Label style={{ color: '#fff', fontSize: '14px' }}>Full Name</Label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <User style={{ position: 'absolute', left: '14px', width: '18px', height: '18px', color: '#A0A0B0' }} />
                  <Input type="text" placeholder="John Doe" style={{ background: 'rgba(15, 15, 26, 0.6)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px', padding: '14px 14px 14px 44px', color: '#fff', fontSize: '15px', width: '100%' }} required />
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label style={{ color: '#fff', fontSize: '14px' }}>Email Address</Label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail style={{ position: 'absolute', left: '14px', width: '18px', height: '18px', color: '#A0A0B0' }} />
                <Input type="email" placeholder="you@example.com" style={{ background: 'rgba(15, 15, 26, 0.6)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px', padding: '14px 14px 14px 44px', color: '#fff', fontSize: '15px', width: '100%' }} required />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Label style={{ color: '#fff', fontSize: '14px' }}>Password</Label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock style={{ position: 'absolute', left: '14px', width: '18px', height: '18px', color: '#A0A0B0' }} />
                <Input type={showPassword ? 'text' : 'password'} placeholder="••••••••" style={{ background: 'rgba(15, 15, 26, 0.6)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px', padding: '14px 44px', color: '#fff', fontSize: '15px', width: '100%' }} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '14px', background: 'none', border: 'none', color: '#A0A0B0', cursor: 'pointer' }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '10px' }} disabled={isLoading}>
              {isLoading ? 'Loading...' : <>{isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} /></>}
            </Button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '24px', color: '#A0A0B0', fontSize: '14px' }}>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button onClick={() => setIsLogin(!isLogin)} style={{ background: 'none', border: 'none', color: '#8B5CF6', fontWeight: 600, cursor: 'pointer', marginLeft: '4px' }}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
