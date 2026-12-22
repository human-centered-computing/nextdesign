type EvidenceRow = { name: string; dockerState: string; method?: string; path?: string; status?: number | null; outcome: string };
export const LOCAL_NEXTAPI_RECORDS: { checkedAt: string; modules: EvidenceRow[]; gemini: { request: string; result: string; tests: number; provider: string }; shield: { health: number; mask: string; restore: string } } = {
  "checkedAt": "2026-12-16T01:54:46.174353+00:00",
  "modules": [
    {
      "name": "NextLife",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextlife/health",
      "status": 200,
      "outcome": "HTTP_JSON_RESPONSE_ONLY"
    },
    {
      "name": "NextDesign",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextdesign/theme",
      "status": 503,
      "outcome": "UNAVAILABLE"
    },
    {
      "name": "NextID",
      "dockerState": "running",
      "method": "GET",
      "path": "/id/realms/nextlife/.well-known/openid-configuration",
      "status": 200,
      "outcome": "HTTP_JSON_RESPONSE_ONLY"
    },
    {
      "name": "NextRole",
      "dockerState": "not-installed",
      "outcome": "DOCKER_ONLY"
    },
    {
      "name": "NextLog",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextlog/audit-events",
      "status": 401,
      "outcome": "AUTH_REQUIRED"
    },
    {
      "name": "NextSupport",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextsupport/health",
      "status": 200,
      "outcome": "HTTP_JSON_RESPONSE_ONLY"
    },
    {
      "name": "NextVoice",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextvoice/feedback",
      "status": 401,
      "outcome": "AUTH_REQUIRED"
    },
    {
      "name": "NextOrg",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextorg/units",
      "status": 401,
      "outcome": "AUTH_REQUIRED"
    },
    {
      "name": "NextProject",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextproject/projects",
      "status": 401,
      "outcome": "AUTH_REQUIRED"
    },
    {
      "name": "NextResult",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextresult/summary",
      "status": 401,
      "outcome": "AUTH_REQUIRED"
    },
    {
      "name": "NextAI",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextai/gateway/v1/providers",
      "status": 401,
      "outcome": "AUTH_REQUIRED"
    },
    {
      "name": "NextShield",
      "dockerState": "not-installed",
      "method": "GET",
      "path": "/api/nextshield/health",
      "status": 503,
      "outcome": "UNAVAILABLE"
    },
    {
      "name": "NextDeveloper",
      "dockerState": "running",
      "outcome": "DOCKER_ONLY"
    },
    {
      "name": "NextHuman",
      "dockerState": "not-installed",
      "outcome": "DOCKER_ONLY"
    },
    {
      "name": "NextContribution",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextcontribution/status",
      "status": 200,
      "outcome": "HTTP_JSON_RESPONSE_ONLY"
    },
    {
      "name": "NextLedger",
      "dockerState": "not-installed",
      "outcome": "DOCKER_ONLY"
    },
    {
      "name": "NextNotify",
      "dockerState": "running",
      "method": "GET",
      "path": "/api/nextnotify/health",
      "status": 200,
      "outcome": "HTTP_JSON_RESPONSE_ONLY"
    },
    {
      "name": "NextStorage",
      "dockerState": "not-installed",
      "outcome": "DOCKER_ONLY"
    },
    {
      "name": "NextVote",
      "dockerState": "not-installed",
      "outcome": "DOCKER_ONLY"
    },
    {
      "name": "NextAgora",
      "dockerState": "not-installed",
      "outcome": "DOCKER_ONLY"
    }
  ],
  "gemini": {
    "request": "7 + 5 sonucunu rakam olarak yaz",
    "result": "12",
    "tests": 49,
    "provider": "Gemini via authenticated local Antigravity"
  },
  "shield": {
    "health": 200,
    "mask": "normal / strict",
    "restore": "verified"
  }
};
