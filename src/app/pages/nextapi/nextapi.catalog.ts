// Mirror of nextapi/docs/local-test-catalog.json for the shared portal.
import { NEXTAPI_MODULE_DIRECTORY } from './nextapi.module-directory';

type Mode = 'route-check' | 'contract' | 'isolated-java' | 'fixture-test';
export type ApiOperation = { id: string; method: 'GET' | 'POST'; path: string; mode: Mode; sample: Readonly<Record<string, unknown>> };
type ModuleApi = { id: string; name: string; operations: readonly ApiOperation[]; internal?: boolean };
const DOCUMENTED_API_CATALOG: readonly Omit<ModuleApi, 'id' | 'internal'>[] = [
  {
    "name": "NextAgora",
    "operations": []
  },
  {
    "name": "NextAI",
    "operations": [
      {
        "id": "ai-observed",
        "method": "GET",
        "path": "/api/nextai/gateway/v1/providers",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextai/gateway/v1/providers",
          "headers": {
            "Accept": "application/json"
          }
        }
      },
      {
        "id": "ai-health",
        "method": "GET",
        "path": "/api/nextai/health",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextai/health",
          "headers": {
            "Accept": "application/json"
          }
        }
      },
      {
        "id": "ai-generate",
        "method": "POST",
        "path": "/api/nextai/gateway/v1/providers/{id}/generate",
        "mode": "contract",
        "sample": {
          "module": "NextAI",
          "purpose": "Synthetic API example",
          "dataClassification": "PUBLIC",
          "text": "7 + 5 sonucunu rakam olarak yaz",
          "maxOutputTokens": 16
        }
      },
      {
        "id": "ai-agents",
        "method": "GET",
        "path": "/api/nextai/agents",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextai/agents",
          "headers": {
            "Accept": "application/json"
          }
        }
      },
      {
        "id": "ai-agent-generate",
        "method": "POST",
        "path": "/api/nextai/agents/{id}/generate",
        "mode": "contract",
        "sample": {
          "dataClassification": "INTERNAL",
          "text": "Kısa bir teknik özet hazırla."
        }
      },
      {
        "id": "ai-agent-deliberate",
        "method": "POST",
        "path": "/api/nextai/agents/{id}/deliberate",
        "mode": "contract",
        "sample": {
          "routeIds": [
            "llama-confidential",
            "llama-large-confidential"
          ],
          "dataClassification": "CONFIDENTIAL",
          "discussion": false,
          "text": "Taslağı değerlendir."
        }
      },
      {
        "id": "ai-discovery-scan",
        "method": "POST",
        "path": "/api/nextai/discovery/scan",
        "mode": "contract",
        "sample": {}
      }
    ]
  },
  {
    "name": "NextApproval",
    "operations": []
  },
  {
    "name": "NextCatalog",
    "operations": []
  },
  {
    "name": "NextCode",
    "operations": []
  },
  {
    "name": "NextCollect",
    "operations": []
  },
  {
    "name": "NextConfig",
    "operations": []
  },
  {
    "name": "NextContribution",
    "operations": [
      {
        "id": "contribution-observed",
        "method": "GET",
        "path": "/api/nextcontribution/status",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextcontribution/status",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextDesign",
    "operations": [
      {
        "id": "design-observed",
        "method": "GET",
        "path": "/api/nextdesign/theme",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextdesign/theme",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextDeveloper",
    "operations": []
  },
  {
    "name": "NextDocs",
    "operations": []
  },
  {
    "name": "NextEthics",
    "operations": []
  },
  {
    "name": "NextEvidence",
    "operations": []
  },
  {
    "name": "NextFlow",
    "operations": []
  },
  {
    "name": "NextForm",
    "operations": []
  },
  {
    "name": "NextGithub",
    "operations": [{
      "id": "github-health-contract",
      "method": "GET",
      "path": "/api/nextgithub/health",
      "mode": "contract",
      "sample": {"method":"GET","path":"/api/nextgithub/health"}
    }]
  },
  {
    "name": "NextHuman",
    "operations": []
  },
  {
    "name": "NextID",
    "operations": [
      {
        "id": "id-observed",
        "method": "GET",
        "path": "/id/realms/nextlife/.well-known/openid-configuration",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/id/realms/nextlife/.well-known/openid-configuration",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextLedger",
    "operations": []
  },
  {
    "name": "NextLife",
    "operations": [
      {
        "id": "life-observed",
        "method": "GET",
        "path": "/api/nextlife/health",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextlife/health",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextLog",
    "operations": [
      {
        "id": "log-observed",
        "method": "GET",
        "path": "/api/nextlog/audit-events",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextlog/audit-events",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextMessage",
    "operations": []
  },
  {
    "name": "NextMonitor",
    "operations": []
  },
  {
    "name": "NextNotify",
    "operations": [
      {
        "id": "notify-observed",
        "method": "GET",
        "path": "/api/nextnotify/health",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextnotify/health",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextOrg",
    "operations": [
      {
        "id": "org-observed",
        "method": "GET",
        "path": "/api/nextorg/units",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextorg/units",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextPerson",
    "operations": []
  },
  {
    "name": "NextProject",
    "operations": [
      {
        "id": "project-observed",
        "method": "GET",
        "path": "/api/nextproject/projects",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextproject/projects",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextResult",
    "operations": [
      {
        "id": "result-observed",
        "method": "GET",
        "path": "/api/nextresult/summary",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextresult/summary",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextRoadmap",
    "operations": []
  },
  {
    "name": "NextRole",
    "operations": []
  },
  {
    "name": "NextSearch",
    "operations": []
  },
  {
    "name": "NextSetup",
    "operations": []
  },
  {
    "name": "NextShield",
    "operations": [
      {
        "id": "shield-observed",
        "method": "GET",
        "path": "/api/nextshield/health",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextshield/health",
          "headers": {
            "Accept": "application/json"
          }
        }
      },
      {
        "id": "shield-java-health",
        "method": "GET",
        "path": "/v1/health",
        "mode": "isolated-java",
        "sample": {
          "method": "GET",
          "path": "/v1/health"
        }
      },
      {
        "id": "shield-java-mask",
        "method": "POST",
        "path": "/v1/mask",
        "mode": "isolated-java",
        "sample": {
          "text": "Ada Örnek: ada@example.invalid",
          "mode": "normal"
        }
      },
      {
        "id": "shield-java-restore",
        "method": "POST",
        "path": "/v1/restore",
        "mode": "isolated-java",
        "sample": {
          "original": "Ada Örnek: ada@example.invalid",
          "masked": "<exact mask output>",
          "processed": "<synthetic output with unchanged tokens>",
          "mode": "normal",
          "receipt": "<receipt returned by the same mask call>"
        }
      },
      {
        "id": "shield-portal-mask",
        "method": "POST",
        "path": "/api/nextshield/test/mask",
        "mode": "fixture-test",
        "sample": {
          "fixtureId": "contact",
          "mode": "normal",
          "text": "E-posta: test-42@demo.invalid\nKurum üyeliği: Demo Team"
        }
      },
      {
        "id": "shield-portal-restore",
        "method": "POST",
        "path": "/api/nextshield/test/restore",
        "mode": "fixture-test",
        "sample": {
          "original": "<mask response original>",
          "masked": "<mask response masked>",
          "processed": "Rapor: <mask response masked>",
          "mode": "normal",
          "receipt": "<receipt from the same measurement>"
        }
      },
      {
        "id": "shield-java-sanitize-text",
        "method": "POST",
        "path": "/v1/sanitize",
        "mode": "isolated-java",
        "sample": {
          "text": "Asansör kapısı açılmıyor.",
          "mode": "strict",
          "profile": "nextvoice-feedback-text-v1",
          "format": "TEXT"
        }
      },
      {
        "id": "shield-java-sanitize-json",
        "method": "POST",
        "path": "/v1/sanitize",
        "mode": "isolated-java",
        "sample": {
          "text": "{\"title\": \"Asansör kapısı\"}",
          "mode": "strict",
          "profile": "nextvoice-feedback-json-v1",
          "format": "JSON"
        }
      }
    ]
  },
  {
    "name": "NextStorage",
    "operations": []
  },
  {
    "name": "NextSupport",
    "operations": [
      {
        "id": "support-observed",
        "method": "GET",
        "path": "/api/nextsupport/health",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextsupport/health",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextTask",
    "operations": []
  },
  {
    "name": "NextVision",
    "operations": []
  },
  {
    "name": "NextVoice",
    "operations": [
      {
        "id": "voice-observed",
        "method": "GET",
        "path": "/api/nextvoice/feedback",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextvoice/feedback",
          "headers": {
            "Accept": "application/json"
          }
        }
      },
      {
        "id": "voice-units",
        "method": "GET",
        "path": "/api/nextvoice/units",
        "mode": "route-check",
        "sample": {
          "method": "GET",
          "path": "/api/nextvoice/units",
          "headers": {
            "Accept": "application/json"
          }
        }
      }
    ]
  },
  {
    "name": "NextVote",
    "operations": []
  }
];

// Coverage follows the canonical NextCatalog directory, but the existence of a design does not verify an endpoint.
const documentedByName = new Map(DOCUMENTED_API_CATALOG.map(module => [module.name.toLowerCase(), module]));
export const NEXTAPI_CATALOG: readonly ModuleApi[] = [
  ...NEXTAPI_MODULE_DIRECTORY.map(({id, name}) => ({ id, name, operations: documentedByName.get(id)?.operations ?? [] })),
  { id: 'nextgithub', name: 'NextGithub', operations: documentedByName.get('nextgithub')?.operations ?? [], internal: true },
].sort((a, b) => a.name.localeCompare(b.name, 'en'));
