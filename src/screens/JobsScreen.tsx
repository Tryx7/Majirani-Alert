import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Briefcase, DollarSign, Clock, 
  Bookmark, Share2, Filter, ChevronRight, Building2,
  Star, CheckCircle2, X, SlidersHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Freelance';
  postedAt: string;
  description: string;
  requirements: string[];
  skills: string[];
  isBookmarked: boolean;
  isRemote: boolean;
  companyRating: number;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Product Designer',
    company: 'TechCorp',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    location: 'San Francisco, CA',
    salary: '$120k - $160k',
    type: 'Full-time',
    postedAt: '2 days ago',
    description: 'We are looking for an experienced Product Designer to join our growing team. You will work on cutting-edge products used by millions of users worldwide.',
    requirements: ['5+ years of experience', 'Figma expertise', 'Design systems knowledge'],
    skills: ['UI/UX', 'Figma', 'Prototyping', 'Design Systems'],
    isBookmarked: false,
    isRemote: true,
    companyRating: 4.8
  },
  {
    id: '2',
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    companyLogo: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=100&h=100&fit=crop',
    location: 'New York, NY',
    salary: '$100k - $140k',
    type: 'Full-time',
    postedAt: '5 hours ago',
    description: 'Join our fast-paced startup building the next generation of web applications. React/TypeScript expertise required.',
    requirements: ['3+ years React experience', 'TypeScript proficiency', 'Node.js knowledge'],
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
    isBookmarked: true,
    isRemote: false,
    companyRating: 4.5
  },
  {
    id: '3',
    title: 'Marketing Manager',
    company: 'GrowthLabs',
    companyLogo: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&h=100&fit=crop',
    location: 'Austin, TX',
    salary: '$90k - $120k',
    type: 'Contract',
    postedAt: '1 week ago',
    description: 'Lead our marketing initiatives and drive growth. Looking for someone with strong analytical skills and creative mindset.',
    requirements: ['B2B marketing experience', 'Data analysis skills', 'Campaign management'],
    skills: ['Marketing', 'Analytics', 'SEO', 'Content Strategy'],
    isBookmarked: false,
    isRemote: true,
    companyRating: 4.2
  },
  {
    id: '4',
    title: 'Mobile Developer (iOS)',
    company: 'AppWorks',
    companyLogo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop',
    location: 'Seattle, WA',
    salary: '$130k - $170k',
    type: 'Full-time',
    postedAt: '3 days ago',
    description: 'Build beautiful iOS applications using SwiftUI. Join a team passionate about mobile experiences.',
    requirements: ['Swift/SwiftUI expertise', 'App Store experience', 'UI/UX sensibility'],
    skills: ['Swift', 'SwiftUI', 'iOS', 'Core Data'],
    isBookmarked: false,
    isRemote: false,
    companyRating: 4.6
  }
];

const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Freelance', 'Remote'];

export default function JobsScreen() {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'All' || 
                         (activeFilter === 'Remote' ? job.isRemote : job.type === activeFilter);
    return matchesSearch && matchesFilter;
  });

  const handleBookmark = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, isBookmarked: !job.isBookmarked } : job
    ));
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0F0F1A' }}>
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          padding: '16px', 
          background: 'rgba(26, 26, 46, 0.8)', 
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}
      >
        <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, marginBottom: '16px' }}>
          Find Your Dream Job
        </h1>
        
        {/* Search Bar */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#A0A0B0' }} />
            <Input 
              placeholder="Search jobs, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                background: 'rgba(15, 15, 26, 0.6)', 
                border: '1px solid rgba(255, 255, 255, 0.1)', 
                borderRadius: '12px', 
                padding: '12px 12px 12px 40px', 
                color: '#fff', 
                width: '100%' 
              }}
            />
          </div>
          <Button 
            variant="ghost" 
            onClick={() => setShowFilters(!showFilters)}
            style={{ 
              background: showFilters ? 'rgba(139, 92, 246, 0.2)' : 'rgba(15, 15, 26, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              color: showFilters ? '#8B5CF6' : '#A0A0B0'
            }}
          >
            <SlidersHorizontal size={20} />
          </Button>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {jobTypes.map((type) => (
            <motion.button
              key={type}
              onClick={() => setActiveFilter(type)}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: 'none',
                background: activeFilter === type 
                  ? 'linear-gradient(135deg, #8B5CF6, #3B82F6)' 
                  : 'rgba(255, 255, 255, 0.05)',
                color: activeFilter === type ? '#fff' : '#A0A0B0',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {type}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Job List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <span style={{ color: '#A0A0B0', fontSize: '14px' }}>
            {filteredJobs.length} jobs found
          </span>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#8B5CF6', fontSize: '13px', background: 'none', border: 'none', cursor: 'pointer' }}>
            <Filter size={14} /> Sort by: Recent
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedJob(job)}
              style={{
                background: 'rgba(26, 26, 46, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                padding: '16px',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <Avatar style={{ width: '48px', height: '48px', borderRadius: '12px' }}>
                  <AvatarImage src={job.companyLogo} />
                  <AvatarFallback><Building2 size={24} /></AvatarFallback>
                </Avatar>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>
                    {job.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A0A0B0', fontSize: '13px' }}>
                    <span>{job.company}</span>
                    <span>•</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={12} fill="#FFD700" color="#FFD700" />
                      {job.companyRating}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={(e) => handleBookmark(job.id, e)}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: job.isBookmarked ? '#8B5CF6' : '#A0A0B0',
                    cursor: 'pointer',
                    padding: '4px'
                  }}
                >
                  <Bookmark size={20} fill={job.isBookmarked ? 'currentColor' : 'none'} />
                </button>
              </div>

              <p style={{ color: '#E0E0E0', fontSize: '14px', lineHeight: 1.5, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {job.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {job.skills.slice(0, 3).map((skill, i) => (
                  <Badge key={i} style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8B5CF6', fontSize: '11px' }}>
                    {skill}
                  </Badge>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#A0A0B0', fontSize: '12px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10B981' }}>
                    <DollarSign size={14} /> {job.salary}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> {job.isRemote ? 'Remote' : job.location}
                  </span>
                </div>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#A0A0B0', fontSize: '12px' }}>
                  <Clock size={14} /> {job.postedAt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Job Detail Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedJob(null)}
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
                maxHeight: '85vh',
                background: '#1A1A2E',
                borderRadius: '24px 24px 0 0',
                overflowY: 'auto'
              }}
            >
              <div style={{ padding: '24px' }}>
                {/* Handle */}
                <div style={{ width: '40px', height: '4px', background: 'rgba(255, 255, 255, 0.2)', borderRadius: '2px', margin: '0 auto 20px' }} />

                <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                  <Avatar style={{ width: '64px', height: '64px', borderRadius: '16px' }}>
                    <AvatarImage src={selectedJob.companyLogo} />
                    <AvatarFallback><Building2 size={32} /></AvatarFallback>
                  </Avatar>
                  <div style={{ flex: 1 }}>
                    <h2 style={{ color: '#fff', fontSize: '22px', fontWeight: 700, margin: '0 0 4px 0' }}>
                      {selectedJob.title}
                    </h2>
                    <p style={{ color: '#A0A0B0', fontSize: '15px', marginBottom: '8px' }}>{selectedJob.company}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Badge style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#8B5CF6' }}>
                        {selectedJob.type}
                      </Badge>
                      {selectedJob.isRemote && (
                        <Badge style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10B981' }}>
                          Remote
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '12px' }}>
                    <DollarSign size={20} color="#8B5CF6" style={{ marginBottom: '8px' }} />
                    <p style={{ color: '#A0A0B0', fontSize: '12px', margin: '0 0 4px 0' }}>Salary</p>
                    <p style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>{selectedJob.salary}</p>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '12px' }}>
                    <MapPin size={20} color="#8B5CF6" style={{ marginBottom: '8px' }} />
                    <p style={{ color: '#A0A0B0', fontSize: '12px', margin: '0 0 4px 0' }}>Location</p>
                    <p style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>{selectedJob.location}</p>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '12px' }}>
                    <Clock size={20} color="#8B5CF6" style={{ marginBottom: '8px' }} />
                    <p style={{ color: '#A0A0B0', fontSize: '12px', margin: '0 0 4px 0' }}>Posted</p>
                    <p style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>{selectedJob.postedAt}</p>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '12px' }}>
                    <Star size={20} color="#8B5CF6" style={{ marginBottom: '8px' }} />
                    <p style={{ color: '#A0A0B0', fontSize: '12px', margin: '0 0 4px 0' }}>Rating</p>
                    <p style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>{selectedJob.companyRating}/5.0</p>
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Description</h3>
                  <p style={{ color: '#E0E0E0', fontSize: '14px', lineHeight: 1.6 }}>{selectedJob.description}</p>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Requirements</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E0E0E0', fontSize: '14px' }}>
                        <CheckCircle2 size={16} color="#10B981" /> {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>Skills</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {selectedJob.skills.map((skill, i) => (
                      <Badge key={i} style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8B5CF6', padding: '6px 12px' }}>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <Button 
                    style={{ 
                      flex: 1, 
                      padding: '14px', 
                      background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)', 
                      border: 'none', 
                      borderRadius: '12px', 
                      color: '#fff', 
                      fontSize: '15px', 
                      fontWeight: 600 
                    }}
                  >
                    Apply Now
                  </Button>
                  <Button 
                    variant="ghost"
                    style={{ 
                      padding: '14px 20px', 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      border: '1px solid rgba(255, 255, 255, 0.1)', 
                      borderRadius: '12px', 
                      color: '#fff' 
                    }}
                  >
                    <Share2 size={20} />
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}