import { useState, useEffect } from 'react';
import { SpatialCore } from './components/SpatialCore';
import { IntentConsole } from './components/IntentConsole';
import { SystemArchitecture } from './components/SystemArchitecture';
import { SupernovaSpace3D } from './components/SupernovaSpace3D';
import { LivingRagPipeline } from './components/LivingRagPipeline';
import { PipelineGuardians } from './components/PipelineGuardians';
import { Box, Terminal, Layers, Sparkles, Compass } from 'lucide-react';
import './App.css';

export function App() {
  const [isExecutingQuery, setIsExecutingQuery] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = currentScrollY / maxScroll;
      setScrollProgress(progress);

      if (currentScrollY > 40) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExecuteQuery = () => {
    setIsExecutingQuery(true);
    setTimeout(() => setIsExecutingQuery(false), 4500);
  };

  const getStageStyle = (startProg: number, endProg: number, stageIdx: number = 0) => {
    const stageWidth = endProg - startProg;
    const relativeProgress = (scrollProgress - startProg) / stageWidth;
    const clamped = Math.max(0, Math.min(1, relativeProgress));
    
    const scale = 0.85 + clamped * 0.15;
    const fadeOutThreshold = stageIdx === 0 ? 0.99 : 0.95;
    const opacity = clamped < 0.05 ? clamped * 20 : clamped > fadeOutThreshold ? (1 - clamped) / (1 - fadeOutThreshold) : 1;

    return {
      transform: `scale(${scale})`,
      opacity: Math.max(0, Math.min(1, opacity)),
      transition: 'transform 0.2s ease-out, opacity 0.2s ease-out',
    };
  };

  const solidGlassStyle = {
    background: 'rgba(2, 6, 23, 0.9)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    padding: '3rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative' as const,
    zIndex: 20,
    boxSizing: 'border-box' as const,
  };

  return (
    <div className="app-root" style={{ position: 'relative', width: '100%', minHeight: '650vh', backgroundColor: '#020308' }}>
      {/* 3D Dark-Glass & Fiber-Optic Data Architecture Background */}
      <SupernovaSpace3D />

      {/* Transparent Auto-Hiding Header */}
      <nav
        className="navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '80px',
          background: isHeaderVisible ? 'rgba(2, 6, 23, 0.85)' : 'transparent',
          backdropFilter: isHeaderVisible ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isHeaderVisible ? 'blur(20px)' : 'none',
          borderBottom: isHeaderVisible ? '1px solid rgba(255,255,255,0.1)' : 'none',
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1.5rem, 4vw, 3.5rem)',
          zIndex: 1000,
          transform: isHeaderVisible ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isHeaderVisible ? 1 : 0,
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #c084fc, #22d3ee)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#020308',
            boxShadow: '0 0 30px rgba(192, 132, 252, 0.5)'
          }}>
            <Sparkles size={22} strokeWidth={2.5} />
          </div>
          <span style={{ color: '#fff', fontWeight: 800, letterSpacing: '-0.02em', fontSize: '1.4rem' }}>CLEVER CRAFT</span>
        </div>

        <div className="nav-links" style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(16px)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)', padding: '0.4rem' }}>
          {[
            { id: 'stage1', label: 'MCP Studio', icon: Compass },
            { id: 'stage2', label: 'Spatial Core', icon: Box },
            { id: 'stage3', label: 'RAG Pipeline', icon: Terminal },
            { id: 'stage4', label: 'Guardians', icon: Layers },
          ].map((link, idx) => {
            const isActive = scrollProgress >= idx * 0.25 && scrollProgress < (idx + 1) * 0.25;
            return (
              <a key={link.id} href={`#${link.id}`} className={`nav-btn ${isActive ? 'active' : ''}`} style={{ textDecoration: 'none' }}>
                <link.icon size={16} /> {link.label}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <div className="status-indicator" style={{ background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.5rem 1rem' }}>
            <span className="status-dot" style={{ backgroundColor: '#22d3ee', boxShadow: '0 0 12px #22d3ee' }} />
            <span style={{ fontWeight: 700, letterSpacing: '0.5px' }}>v2026.4.1 ACTIVE</span>
          </div>
        </div>
      </nav>

      {/* Main Container with 4 Distinct Scroll-Zoom Stages */}
      <main className="main-container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '25vh' }}>
        
        {/* STAGE 1: Full-Screen Data & MCP Studio */}
        <section id="stage1" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '140px 20px', boxSizing: 'border-box' }}>
          <div style={{ ...solidGlassStyle, ...getStageStyle(0.0, 0.25, 0) }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.6rem 1.4rem', borderRadius: '40px', border: '1px solid rgba(192, 132, 252, 0.3)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                <Sparkles size={14} /> 01 • Enterprise Intelligence Core
              </div>
              <h1 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', fontWeight: 900, marginBottom: '1rem', lineHeight: 1.1, letterSpacing: '-0.04em' }}>
                Infinite Data Orchestration & MCP Studio
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
                High-performance MCP data pipelines connecting legacy ERP/CRM systems to real-time AI agency, maintaining sub-20ms retrieval SLAs.
              </p>
            </div>

            <IntentConsole onExecuteQuery={handleExecuteQuery} />
          </div>
        </section>

        {/* STAGE 2: Spatial Architecture */}
        <section id="stage2" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '140px 20px', boxSizing: 'border-box' }}>
          <div style={{ ...solidGlassStyle, ...getStageStyle(0.25, 0.5, 1) }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.6rem 1.4rem', borderRadius: '40px', border: '1px solid rgba(34, 211, 238, 0.3)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                <Box size={14} /> 02 • Spatial Data Architecture
              </div>
              <h2 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
                Multi-Tenant Data Residency
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                Deterministic JSON contracts and secure SQLite isolation connecting US and Ljubljana hubs with millisecond precision.
              </p>
            </div>

            <SpatialCore onNavigate={() => {}} />
          </div>
        </section>

        {/* STAGE 3: Living RAG Motion Pipeline */}
        <section id="stage3" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '140px 20px', boxSizing: 'border-box' }}>
          <div style={{ ...solidGlassStyle, ...getStageStyle(0.5, 0.75, 2) }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '0.6rem 1.4rem', borderRadius: '40px', border: '1px solid rgba(56, 189, 248, 0.3)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                <Terminal size={14} /> 03 • Living Motion Pipeline
              </div>
              <h2 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
                Real-Time Query Transit
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                Watch sovereign data payloads traverse glowing tracks from Browser through Gemini embeddings to secure tenant-isolated storage.
              </p>
            </div>

            <LivingRagPipeline isExecuting={isExecutingQuery} />
          </div>
        </section>

        {/* STAGE 4: Pipeline Guardians & System Architecture */}
        <section id="stage4" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '140px 20px', boxSizing: 'border-box' }}>
          <div style={{ ...solidGlassStyle, ...getStageStyle(0.75, 1.0, 3) }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(74, 222, 128, 0.1)', color: '#4ade80', padding: '0.6rem 1.4rem', borderRadius: '40px', border: '1px solid rgba(74, 222, 128, 0.3)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                <Layers size={14} /> 04 • Zero-Trust Compliance
              </div>
              <h2 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
                Enterprise Security Mesh
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                Active file & shield guardians intercepting prompt injection and enforcing fail-closed compliance across all enterprise tenants.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              <PipelineGuardians />
              <SystemArchitecture />
            </div>
          </div>
        </section>

      </main>

      {/* Executive Attribution Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 20,
        background: 'rgba(2, 3, 8, 0.95)',
        backdropFilter: 'blur(32px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '4rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontSize: '1rem', fontWeight: 600 }}>
            Architected by Rajveer Singh Sethi • Applied AI & Spatial Systems
          </span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
          <a href="https://github.com/rajveersciai-web" target="_blank" rel="noopener noreferrer" style={{ color: '#22d3ee', textDecoration: 'none', fontWeight: 600 }}>GITHUB</a>
          <a href="https://www.linkedin.com/in/rajveer-singh-sethi-073783438/" target="_blank" rel="noopener noreferrer" style={{ color: '#c084fc', textDecoration: 'none', fontWeight: 600 }}>LINKEDIN</a>
        </div>
        <div style={{
          background: 'rgba(34, 211, 238, 0.1)',
          border: '1px solid rgba(34, 211, 238, 0.3)',
          padding: '0.5rem 1.5rem',
          borderRadius: '30px',
          color: '#22d3ee',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px'
        }}>
          BUILT EXCLUSIVELY FOR CLEVER CRAFT
        </div>
      </footer>
    </div>
  );
}

export default App;
