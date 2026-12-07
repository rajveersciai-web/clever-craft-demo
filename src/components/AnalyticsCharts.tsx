import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, ShieldCheck } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state with required ranges: Headcount 51–200, Utilization 50%–95%, Blended Rate $100–$200/hr
  const [headcount, setHeadcount] = useState<number>(75);
  const [utilization, setUtilization] = useState<number>(75);
  const [blendedRate, setBlendedRate] = useState<number>(150);

  // Calculations for Simulator
  const annualHoursPerConsultant = 1800;
  const activeConsultants = headcount * (utilization / 100);
  const annualRevenueM = (activeConsultants * annualHoursPerConsultant * blendedRate) / 1_000_000;
  const operatingExpensesM = annualRevenueM * 0.32; // 32% overhead
  const grossProfitM = annualRevenueM * 0.68;
  const netProfitM = grossProfitM - operatingExpensesM;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> Clever Craft Executive BI & Financial Analytics
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Dynamic data models covering global iPaaS & MCP growth, Workato/Impartner scale comparison, live revenue simulations, and enterprise SLAs.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: Dotted-Matrix Growth & Market Expansion (2024-2036) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} color="#c084fc" /> Global iPaaS & MCP Market Growth
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              34.2% CAGR MCP
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Global iPaaS market ($38.5B by 2030) vs. Model Context Protocol (MCP) Middleware & Orchestration ($4.8B by 2030).
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { year: '2024', ipaaS: 7.2, mcp: 0.65 },
              { year: '2025', ipaaS: 11.4, mcp: 1.20 },
              { year: '2026', ipaaS: 16.8, mcp: 2.15 },
              { year: '2028', ipaaS: 25.0, mcp: 3.40 },
              { year: '2030', ipaaS: 38.5, mcp: 4.80 },
              { year: '2036', ipaaS: 72.0, mcp: 14.50 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '4px', height: '140px' }}>
                  <div
                    title={`Global iPaaS: $${d.ipaaS}B`}
                    style={{
                      width: '10px',
                      height: `${(d.ipaaS / 75) * 100}%`,
                      background: 'linear-gradient(180deg, #c084fc, #7e22ce)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                  <div
                    title={`MCP Middleware: $${d.mcp}B`}
                    style={{
                      width: '10px',
                      height: `${(d.mcp / 75) * 100}%`,
                      background: 'linear-gradient(180deg, #22d3ee, #0891b2)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#c084fc' }}><span style={{ width: 8, height: 8, background: '#c084fc', borderRadius: '50%' }} /> Global iPaaS ($B)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#22d3ee' }}><span style={{ width: 8, height: 8, background: '#22d3ee', borderRadius: '50%' }} /> MCP Middleware ($B)</span>
          </div>
        </div>

        {/* Chart 2: Competitor Scale & Agility Bars (Clever Craft vs Workato & Impartner) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={16} color="#34d399" /> Clever Craft vs Workato & Impartner
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(52, 211, 153, 0.1)', color: '#34d399', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Specialized MCP Architecture
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing integration speed, custom MCP capability, and partner ecosystem agility against Workato, Impartner, and Zapier.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '0.5rem' }}>
            {[
              { name: 'Clever Craft (Custom MCP)', team: 120, agility: 96, color: '#22d3ee' },
              { name: 'Workato (Enterprise iPaaS)', team: 850, agility: 78, color: '#c084fc' },
              { name: 'Impartner (PRM Portal)', team: 320, agility: 72, color: '#fbbf24' },
              { name: 'Zapier (Workflow SaaS)', team: 700, agility: 65, color: '#f97316' },
              { name: 'MuleSoft Anypoint', team: 2400, agility: 54, color: '#f87171' },
            ].map((comp, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: comp.name.includes('Clever Craft') ? '#22d3ee' : '#fff' }}>{comp.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Scale: {comp.team} | Agility Index: <strong>{comp.agility}%</strong>
                  </span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
                  <div style={{ width: `${comp.agility}%`, background: comp.color, borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive Revenue/Margin Simulator with Required Sliders (Headcount 51–200, Utilization 50%–95%, Blended Rate $100–$200/hr) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Consultancy Revenue & Margin Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Interactive Sliders
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Model annual revenue, gross profit, and net cash flow with adjustable headcount (51–200), utilization (50%–95%), and blended rates ($100–$200/hr).
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Headcount (51–200)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{headcount} specialists</span>
              </div>
              <input
                type="range"
                min="51"
                max="200"
                step="5"
                value={headcount}
                onChange={(e) => setHeadcount(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Utilization (50%–95%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{utilization}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                step="5"
                value={utilization}
                onChange={(e) => setUtilization(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Blended Hourly Rate ($100–$200/hr)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>${blendedRate}/hr</span>
              </div>
              <input
                type="range"
                min="100"
                max="200"
                step="5"
                value={blendedRate}
                onChange={(e) => setBlendedRate(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ANNUAL REVENUE</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${annualRevenueM.toFixed(2)}M</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>GROSS PROFIT</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${grossProfitM.toFixed(2)}M</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>NET CASH FLOW</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${netProfitM.toFixed(2)}M</div>
            </div>
          </div>
        </div>

        {/* Chart 4: MCP Statement of Work SLA Metrics */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="#22d3ee" /> 12-Week MCP Statement of Work SLAs
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              100% Guaranteed
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Core delivery phases covering ERP integration, Model Context Protocol servers, PRM sync, and security hardening.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginTop: '0.5rem' }}>
            {[
              { metric: 'ERP & CRM Middleware Connectivity', score: 100, color: '#22d3ee' },
              { metric: 'MCP Server Latency (<20ms)', score: 98.5, color: '#34d399' },
              { metric: 'PRM Portal & Partner Sync', score: 100, color: '#c084fc' },
              { metric: 'Zero-Trust Security & Row Isolation', score: 100, color: '#fbbf24' },
            ].map((sla, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: '#fff' }}>{sla.metric}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: sla.color, fontWeight: 700 }}>{sla.score}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${sla.score}%`, height: '100%', background: sla.color, borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
