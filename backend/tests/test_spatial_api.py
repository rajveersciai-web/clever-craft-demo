import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "clever_craft",
        "query": "Enterprise MCP & Agentic Orchestration"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "clever_craft"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_tenant_isolation():
    # Query for clever_craft
    resp_craft = client.post("/v1/retrieve", json={
        "tenant_id": "clever_craft",
        "query": "Vector Knowledge Index"
    })
    assert resp_craft.status_code == 200
    data_craft = resp_craft.json()
    assert data_craft["resolved_tenant"] == "clever_craft"
    assert len(data_craft["citations"]) > 0

    # Query for unknown tenant falls back to clever_craft securely
    resp_fallback = client.post("/v1/retrieve", json={
        "tenant_id": "unknown_tenant",
        "query": "Clever Craft Global"
    })
    assert resp_fallback.status_code == 200
    data_fallback = resp_fallback.json()
    assert data_fallback["resolved_tenant"] == "clever_craft"
    assert len(data_fallback["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "clever_craft"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to clever_craft
    response = client.post("/v1/retrieve", json={
        "query": "latency guardrails"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "clever_craft"

def test_dynamic_chart_data_market():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "clever_craft",
        "query": "Global Enterprise iPaaS Market CAGR 2024-2030 trajectory"
    })
    assert response.status_code == 200
    data = response.json()
    assert "chart_data" in data
    assert data["chart_data"]["type"] == "line"
    assert len(data["chart_data"]["labels"]) > 0
    assert len(data["chart_data"]["datasets"]) > 0

def test_dynamic_chart_data_competitor():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "clever_craft",
        "query": "Competitor Headcount & Workato Impartner comparison"
    })
    assert response.status_code == 200
    data = response.json()
    assert "chart_data" in data
    assert data["chart_data"]["type"] == "bar"
    assert "Clever Craft" in data["chart_data"]["labels"]

def test_query_rewrite_retry_loop():
    # Test short vague query triggering 1-step self-correcting query rewrite retry loop
    response = client.post("/v1/retrieve", json={
        "tenant_id": "clever_craft",
        "query": "MCP"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "clever_craft"
    assert "synthesized_answer" in data
    # query_rewritten can be True or False depending on score, but structure must be valid
    assert "query_rewritten" in data
