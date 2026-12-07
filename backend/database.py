import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check if clever_craft chunks exist, if not seed default enterprise chunks for clever_craft
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks WHERE tenant_id = 'clever_craft'")
    row = cursor.fetchone()
    if not row or row["count"] == 0:
        seed_chunks = [
            # Chunk 1: Company Profile & Financial Scale
            (
                "clever_craft",
                "Company Profile & Financial Scale",
                "Founded in 2022, Clever Craft Global (clevercraft.com) is led by CEO Jonathan Theisfield. Headquartered across the United States (Houston Metro commercial hub) and Ljubljana, Slovenia (R&D & software engineering hub), Clever Craft is privately held with 51–200 employees, generating an estimated $6.0M–$20.0M in annual revenue (~$80k–$120k per-employee benchmark) with zero external VC dilution.",
                json.dumps([0.18, 0.85, 0.35, 0.72]),
                json.dumps({"category": "company_profile", "tenant": "clever_craft"})
            ),
            # Chunk 2: Workforce & Technical Talent Breakdown
            (
                "clever_craft",
                "Workforce & Technical Talent Breakdown",
                "Clever Craft is a technical, builder-led organization where 79% of staff is dedicated to Engineering, Product, and Research (42% Engineering, 32% Product Management & Architecture, 18% Sales/Marketing/Support, 10% Operations, 5% Research & Innovation), pairing senior US leadership with top-tier Slovenian engineering talent.",
                json.dumps([0.25, 0.82, 0.39, 0.65]),
                json.dumps({"category": "workforce", "tenant": "clever_craft"})
            ),
            # Chunk 3: Core Product Positioning — Orchestrate – Enrich – Deliver
            (
                "clever_craft",
                "Core Product Positioning — Orchestrate – Enrich – Deliver",
                "Clever Craft operates as a middleware and Model Context Protocol (MCP) orchestration layer connecting fragmented legacy ERP/CRM systems (SAP ECC, Oracle EBS, Microsoft Dynamics, MS SQL Server) into modern Partner Relationship Management (PRM) portals and AI agents without replacing core databases.",
                json.dumps([0.30, 0.75, 0.80, 0.42]),
                json.dumps({"category": "product_positioning", "tenant": "clever_craft"})
            ),
            # Chunk 4: Operational Performance & Turnaround Speedup
            (
                "clever_craft",
                "Operational Performance & Turnaround Speedup",
                "Clever Craft cuts complex, non-standard enterprise order processing turnaround by 87% to 90% (from 10–15 days down to 1–2 days); orchestrating over $1B+ in annual customer revenue for a single Fortune 500 enterprise client (including Hewlett Packard).",
                json.dumps([0.21, 0.78, 0.85, 0.49]),
                json.dumps({"category": "operational_performance", "tenant": "clever_craft"})
            ),
            # Chunk 5: Target Market Growth — Global Enterprise iPaaS, PRM & Data Orchestration
            (
                "clever_craft",
                "Target Market Growth — Global Enterprise iPaaS, PRM & Data Orchestration",
                "The global enterprise iPaaS, PRM, and data orchestration market is expanding at a 20.9% CAGR from $12.8B (2024) to $40.0B by 2030, accelerated by enterprises wiring AI agents (via Model Context Protocol) into legacy ERPs and modernizing partner ecosystems.",
                json.dumps([0.35, 0.68, 0.82, 0.46]),
                json.dumps({"category": "market_growth", "tenant": "clever_craft"})
            ),
            # Chunk 6: Core Technology Stack & Architecture Capabilities
            (
                "clever_craft",
                "Core Technology Stack & Architecture Capabilities",
                "Clever Craft's core tech stack comprises AI & Agentic Orchestration (Model Context Protocol / MCP engineering, LLM application integration, in-flight governance), APIs & Automation (custom REST APIs, Microsoft Power Automate, Power Query), MS SQL Server multi-cloud Azure infrastructure, and headless React/Angular/jQuery portals.",
                json.dumps([0.28, 0.70, 0.79, 0.55]),
                json.dumps({"category": "technology_stack", "tenant": "clever_craft"})
            ),
            # Chunk 7: Competitive Battlecard — Clever Craft vs. Workato
            (
                "clever_craft",
                "Competitive Battlecard — Clever Craft vs. Workato",
                "Workato (~1,200+ staff) relies on prebuilt connectors and self-serve iPaaS recipes; Clever Craft wins complex Fortune 500 non-standard ERP/PRM workflows with bespoke MCP middleware and turnkey senior engineering teams rather than rigid prepackaged recipes.",
                json.dumps([0.39, 0.55, 0.71, 0.68]),
                json.dumps({"category": "competition", "rival": "workato", "tenant": "clever_craft"})
            ),
            # Chunk 8: Competitive Battlecard — Clever Craft vs. Impartner
            (
                "clever_craft",
                "Competitive Battlecard — Clever Craft vs. Impartner",
                "Impartner (~500 staff) sells standardized multi-tenant PRM SaaS; Clever Craft wins when partners demand custom UX, complex multi-tier pricing/deal-registration logic, and deep non-API legacy ERP synchronization.",
                json.dumps([0.33, 0.60, 0.67, 0.61]),
                json.dumps({"category": "competition", "rival": "impartner", "tenant": "clever_craft"})
            ),
            # Chunk 9: Competitive Battlecard — Clever Craft vs. MuleSoft & Channeltivity
            (
                "clever_craft",
                "Competitive Battlecard — Clever Craft vs. MuleSoft & Channeltivity",
                "MuleSoft (~8,000+ staff, Salesforce) imposes heavy licensing and long enterprise rollouts; Channeltivity (<50 staff) fits basic SMB partner portals. Clever Craft hits the sweet spot of bespoke architectural depth without mega-vendor bloat.",
                json.dumps([0.31, 0.63, 0.74, 0.59]),
                json.dumps({"category": "competition", "rival": "mulesoft_channeltivity", "tenant": "clever_craft"})
            ),
            # Chunk 10: Strategic SWOT & Enterprise Risk Safeguards
            (
                "clever_craft",
                "Strategic SWOT & Enterprise Risk Safeguards",
                "Strengths include high-margin US/Slovenia engineering arbitrage (55%–68% gross margin potential, 15%–22% EBITDA) and sticky Fortune 500 integrations. Risks are mitigated via annual Orchestration Platform & MCP Licenses ($75k–$250k/yr), 2-week Discovery & Schema Audits, and COLA inflation clauses.",
                json.dumps([0.27, 0.76, 0.66, 0.50]),
                json.dumps({"category": "swot_safeguards", "tenant": "clever_craft"})
            ),
            # Chunk 11: Commercial 12-Week MCP & Partner Orchestration SOW
            (
                "clever_craft",
                "Commercial 12-Week MCP & Partner Orchestration SOW",
                "SOW structured as: Weeks 1–3 Legacy Connector & Data Mapping (audit non-API ERP/CRM endpoints, RBAC matrix); Weeks 4–8 Orchestration Engine & Custom PRM UI; Weeks 9–12 MCP Server & AI Agent Rollout (>60% manual order turnaround reduction SLA, 100% client IP ownership, named Lead Architect lock-in).",
                json.dumps([0.24, 0.71, 0.77, 0.54]),
                json.dumps({"category": "commercial_sow", "duration_weeks": 12, "tenant": "clever_craft"})
            ),
            # Chunk 12: Enterprise Vertical Compliance — Tech Hardware & Channel Sales
            (
                "clever_craft",
                "Enterprise Vertical Compliance — Tech Hardware & Channel Sales",
                "Bi-directional connectors linking legacy SAP/Oracle ERP pricing engines with automated Deal Registration, Special Pricing Requests (SPR), and MDF/rebate claims across global distributor tiers (Cisco/HP/Dell-style workflows).",
                json.dumps([0.42, 0.48, 0.81, 0.58]),
                json.dumps({"category": "compliance", "domain": "tech_hardware", "tenant": "clever_craft"})
            ),
            # Chunk 13: Enterprise Vertical Compliance — Banking & Financial Services
            (
                "clever_craft",
                "Enterprise Vertical Compliance — Banking & Financial Services",
                "SOC2, PCI-DSS, and Open Banking readiness; zero-trust data enrichment ensuring MCP AI agents only surface account records authorized for the querying relationship manager, plus immutable prompt/tool audit logs.",
                json.dumps([0.49, 0.43, 0.84, 0.60]),
                json.dumps({"category": "compliance", "domain": "banking", "tenant": "clever_craft"})
            ),
            # Chunk 14: Enterprise Vertical Compliance — Healthcare & MedTech Supply Chain
            (
                "clever_craft",
                "Enterprise Vertical Compliance — Healthcare & MedTech Supply Chain",
                "HIPAA & HL7/FHIR compliance; BAA-ready encrypted data pipelines separating hospital distributor inventory/order orchestration from Protected Health Information (PHI).",
                json.dumps([0.45, 0.51, 0.80, 0.56]),
                json.dumps({"category": "compliance", "domain": "healthcare", "tenant": "clever_craft"})
            ),
            # Chunk 15: Vendor Evaluation Scorecard Weights
            (
                "clever_craft",
                "Vendor Evaluation Scorecard Weights",
                "Scorecard weights: Non-API ERP Flexibility (25%), Custom UX & Workflow Fit (20%), MCP & Embedded AI Readiness (20%), Speed to Out-of-Box Launch (15%), Internal Maintenance Overhead (10%), Global Data Sovereignty (10%).",
                json.dumps([0.22, 0.67, 0.73, 0.52]),
                json.dumps({"category": "evaluation_scorecard", "tenant": "clever_craft"})
            ),
            # Chunk 16: Consultancy Financial & Margin Benchmarks
            (
                "clever_craft",
                "Consultancy Financial & Margin Benchmarks",
                "Financial models: Conservative (60 staff, $8M revenue, $1.05M net profit), Mid-Scale Tier (100 staff, $15M revenue, $2.4M net profit), and Upper Tier (150 staff, $18M revenue, $3.24M net profit) across turnkey orchestration vs. platform retainer mix.",
                json.dumps([0.32, 0.72, 0.68, 0.47]),
                json.dumps({"category": "financial_benchmarks", "tenant": "clever_craft"})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    # Enforce strict row-level tenant isolation: WHERE tenant_id = ?
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
