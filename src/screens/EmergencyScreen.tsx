import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Navigation, AlertTriangle, 
  Shield, HeartPulse, Flame, Car, Users, 
  X, ChevronRight, Siren, Clock, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface EmergencyService {
  id: string;
  name: string;
  category: 'medical' | 'fire' | 'police' | 'roadside' | 'other';
  phone: string;
  description: string;
  icon: React.ElementType;
  color: string;
  isAvailable: boolean;
  responseTime?: string;
}

interface SafetyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  avatar?: string;
}

const emergencyServices: EmergencyService[] = [
  {
    id: '1',
    name: 'Emergency Services',
    category: 'other',
    phone: '911',
    description: 'Police, Fire, Medical Emergency',
    icon: Siren,
    color: '#EF4444',
    isAvailable: true,
    responseTime: '2-5 min'
  },
  {
    id: '2',
    name: 'Medical Emergency',
    category: 'medical',
    phone: '911',
    description: 'Ambulance & Medical Support',
    icon: HeartPulse,
    color: '#EF4444',
    isAvailable: true,
    responseTime: '3-7 min'
  },
  {
    id: '3',
    name: 'Fire Department',
    category: 'fire',
    phone: '911',
    description: 'Fire & Rescue Services',
    icon: Flame,
    color: '#F97316',
    isAvailable: true,
    responseTime: '4-8 min'
  },
  {
    id: '4',
    name: 'Police Department',
    category: 'police',
    phone: '911',
    description: 'Law Enforcement & Security',
    icon: Shield,
    color: '#3B82F6',
    isAvailable: true,
    responseTime: '3-6 min'
  },
  {
    id: '5',
    name: 'Roadside Assistance',
    category: 'roadside',
    phone: '1-800-222-4357',
    description: 'Towing & Vehicle Support',
    icon: Car,
    color: '#8B5CF6',
    isAvailable: true,
    responseTime: '15-30 min'
  },
  {
    id: '6',
    name: 'Poison Control',
    category: 'medical',
    phone: '1-800-222-1222',
    description: '24/7 Poison Emergency Line',
    icon: AlertTriangle,
    color: '#F59E0B',
    isAvailable: true
  }
];

const safetyContacts: SafetyContact[] = [
  { id: '1', name: 'Mom', relation: 'Family', phone: '+1 (555) 123-4567' },
  { id: '2', name: 'Dad', relation: 'Family', phone: '+1 (555) 123-4568' },
  { id: '3', name: 'Emergency Contact', relation: 'Friend', phone: '+1 (555) 987-6543' }
];

const safetyTips = [
  {
    id: '1',
    title: 'Share Your Location',
    description: 'Let trusted contacts know where you are',
    icon: MapPin,
    color: '#10B981'
  },
  {
    id: '2',
    title: 'Stay Calm',
    description: 'Take deep breaths and assess the situation',
    icon: CheckCircle2,
    color: '#3B82F6'
  },
  {
    id: '3',
    title: 'Find Safe Location',
    description: 'Move to a secure area if possible',
    icon: Shield,
    color: '#8B5CF6'
  }
];

export default function EmergencyScreen() {
  const [selectedService, setSelectedService] = useState<EmergencyService | null>(null);
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [sosCountdown, setSOSCountdown] = useState(5);
  const [isSOSActive, setIsSOSActive] = useState(false);

  const handleSOS = () => {
    setShowSOSModal(true);
    let count = 5;
    const interval = setInterval(() => {
      count--;
      setSOSCountdown(count);
      if (count === 0) {
        clearInterval(interval);
        setIsSOSActive(true);
        setTimeout(() => {
          setShowSOSModal(false);
          setIsSOSActive(false);
          setSOSCountdown(5);
        }, 3000);
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setShowSOSModal(false);
    setSOSCountdown(5);
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: '#0F0F1A', position: 'relative' }}>
      {/* SOS Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        style={{
          position: 'sticky',
          top: '0',
          zIndex: 10,
          background: 'linear-gradient(180deg, #0F0F1A 0%, transparent 100%)',
          padding: '20px 16px'
        }}
      >
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleSOS}
          style={{
            width: '100%',
            padding: '24px',
            background: 'linear-gradient(135deg, #EF4444, #DC2626)',
            border: 'none',
            borderRadius: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 20px 40px rgba(239, 68, 68, 0.3)'
          }}
        >
          <Siren size={40} color="#fff" />
          <span style={{ color: '#fff', fontSize: '24px', fontWeight: 700 }}>SOS EMERGENCY</span>
          <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '13px' }}>
            Press and hold for 3 seconds to activate
          </span>
        </motion.button>
      </motion.div>

      <div style={{ padding: '0 16px 100px' }}>
        {/* Location Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: 'rgba(26, 26, 46, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '16px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(139, 92, 246, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <MapPin size={24} color="#8B5CF6" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, margin: '0 0 4px 0' }}>
              Your Location
            </h3>
            <p style={{ color: '#A0A0B0', fontSize: '13px', margin: 0 }}>
              San Francisco, CA • Accurate to 10m
            </p>
          </div>
          <Button variant="ghost" size="sm" style={{ color: '#8B5CF6' }}>
            Share
          </Button>
        </motion.div>

        {/* Emergency Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
            Emergency Services
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
            {emergencyServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.button
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedService(service)}
                  style={{
                    background: 'rgba(26, 26, 46, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '12px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: `${service.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={24} color={service.color} />
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', fontSize: '14px', fontWeight: 600, margin: '0 0 4px 0' }}>
                      {service.name}
                    </h3>
                    <p style={{ color: '#A0A0B0', fontSize: '12px', margin: 0, lineHeight: 1.4 }}>
                      {service.description}
                    </p>
                  </div>
                  {service.responseTime && (
                    <Badge style={{ 
                      background: 'rgba(16, 185, 129, 0.15)', 
                      color: '#10B981',
                      fontSize: '11px',
                      marginTop: 'auto'
                    }}>
                      <Clock size={10} style={{ marginRight: '4px' }} />
                      {service.responseTime}
                    </Badge>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Safety Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ marginBottom: '24px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: 600 }}>
              Safety Contacts
            </h2>
            <Button variant="ghost" size="sm" style={{ color: '#8B5CF6' }}>
              <Users size={16} style={{ marginRight: '4px' }} /> Manage
            </Button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {safetyContacts.map((contact, index) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                style={{
                  background: 'rgba(26, 26, 46, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '16px',
                  fontWeight: 600
                }}>
                  {contact.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, margin: '0 0 2px 0' }}>
                    {contact.name}
                  </h4>
                  <p style={{ color: '#A0A0B0', fontSize: '12px', margin: 0 }}>
                    {contact.relation} • {contact.phone}
                  </p>
                </div>
                <motion.a
                  href={`tel:${contact.phone}`}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10B981'
                  }}
                >
                  <Phone size={18} />
                </motion.a>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Safety Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>
            Safety Tips
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {safetyTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  style={{
                    background: 'rgba(26, 26, 46, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: `${tip.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={20} color={tip.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 600, margin: '0 0 2px 0' }}>
                      {tip.title}
                    </h4>
                    <p style={{ color: '#A0A0B0', fontSize: '12px', margin: 0 }}>
                      {tip.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.8)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'flex-end'
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                background: '#1A1A2E',
                borderRadius: '24px 24px 0 0',
                padding: '24px'
              }}
            >
              <div style={{ width: '40px', height: '4px', background: 'rgba(255, 255, 255, 0.2)', borderRadius: '2px', margin: '0 auto 20px' }} />
              
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '24px',
                  background: `${selectedService.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px'
                }}>
                  <selectedService.icon size={40} color={selectedService.color} />
                </div>
                <h2 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, margin: '0 0 8px 0' }}>
                  {selectedService.name}
                </h2>
                <p style={{ color: '#A0A0B0', fontSize: '14px' }}>
                  {selectedService.description}
                </p>
              </div>

              <div style={{ 
                background: 'rgba(255, 255, 255, 0.03)', 
                borderRadius: '16px', 
                padding: '20px',
                marginBottom: '24px',
                textAlign: 'center'
              }}>
                <p style={{ color: '#A0A0B0', fontSize: '13px', margin: '0 0 8px 0' }}>Emergency Number</p>
                <p style={{ color: '#fff', fontSize: '32px', fontWeight: 700, margin: 0, letterSpacing: '2px' }}>
                  {selectedService.phone}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <motion.a
                  href={`tel:${selectedService.phone}`}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    flex: 1,
                    padding: '16px',
                    background: selectedService.color,
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '16px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    textDecoration: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <Phone size={20} /> Call Now
                </motion.a>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedService(null)}
                  style={{
                    padding: '16px 24px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SOS Modal */}
      <AnimatePresence>
        {showSOSModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.9)',
              zIndex: 200,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            {!isSOSActive ? (
              <>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'rgba(239, 68, 68, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '32px'
                  }}
                >
                  <Siren size={64} color="#EF4444" />
                </motion.div>
                
                <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
                  SOS Activated
                </h2>
                <p style={{ color: '#A0A0B0', fontSize: '16px', textAlign: 'center', marginBottom: '32px' }}>
                  Calling emergency services in {sosCountdown} seconds...
                </p>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={cancelSOS}
                  style={{
                    padding: '16px 32px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '16px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </motion.button>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{ textAlign: 'center' }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  style={{ marginBottom: '24px' }}
                >
                  <CheckCircle2 size={80} color="#10B981" />
                </motion.div>
                <h2 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
                  Help is on the way!
                </h2>
                <p style={{ color: '#A0A0B0', fontSize: '14px' }}>
                  Emergency services have been notified
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}