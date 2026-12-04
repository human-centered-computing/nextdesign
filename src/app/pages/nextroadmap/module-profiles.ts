// Curated display metadata; no private analysis bodies or runtime credentials.
// Historical source evidence and local candidates are intentionally separate.
export interface ModuleTechnology { name: string; observed: string; target: string; latest: string; sourceUrl: string | null; candidate: string | null; }
export interface ModuleComponent { name: string; observed: string; latest: string; license: string; sourceUrl: string | null; }
export interface ModuleProfile { purposeKey: string; kind: string; sharedWith: string | null; assessedOn: string; technologyUrl: string; candidateUrl: string | null; technology: ModuleTechnology[]; components: ModuleComponent[]; }
export const MODULE_PROFILES: Readonly<Record<string, ModuleProfile>> = {
  "nextai": {
    "purposeKey": "roadmap.purpose.nextai",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextAI/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextai/pull/3",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextai/blob/5e7b1a8c8d3a2b2c8ac399d75968e725ebc42bcf/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextai/blob/5e7b1a8c8d3a2b2c8ac399d75968e725ebc42bcf/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextai/blob/44835c120856bd69a48961cb6d4158601d502120/Dockerfile",
        "candidate": "3.10.2"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextagora": {
    "purposeKey": "roadmap.purpose.nextagora",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextAgora/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextapproval": {
    "purposeKey": "roadmap.purpose.nextapproval",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextApproval/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextarchive": {
    "purposeKey": "roadmap.purpose.nextarchive",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextArchive/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextaudit": {
    "purposeKey": "roadmap.purpose.nextaudit",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextAudit/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextcode": {
    "purposeKey": "roadmap.purpose.nextcode",
    "kind": "git",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextCode/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [
      {
        "name": "Forgejo",
        "observed": "17.0.2 rootless, digest-pinned",
        "target": "Keep the verified current version for the sync pilot",
        "latest": "17.0.2 at the check date",
        "sourceUrl": "https://github.com/human-centered-computing/nextcode/blob/225a5f4b7d583eed268b1c835321629b33076485/compose.yaml",
        "candidate": null
      }
    ],
    "components": [
      {
        "name": "Forgejo",
        "observed": "17.0.2, rootless digest-pinned",
        "latest": "17.0.2",
        "license": "GPL-3.0-or-later",
        "sourceUrl": "https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextCode-Core"
      }
    ]
  },
  "nextcontribution": {
    "purposeKey": "roadmap.purpose.nextcontribution",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextContribution/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextcontribution/pull/4",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextcontribution/blob/72b6d89ea56ff4abee44cdebdfd72bfabb0f5917/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.4.5",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextcontribution/blob/72b6d89ea56ff4abee44cdebdfd72bfabb0f5917/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9.9",
        "target": "3.10.2, after verification",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextcontribution/blob/72b6d89ea56ff4abee44cdebdfd72bfabb0f5917/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.4.5",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextdata": {
    "purposeKey": "roadmap.purpose.nextdata",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextData/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextdeveloper": {
    "purposeKey": "roadmap.purpose.nextdeveloper",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextDeveloper/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextdeveloper/pull/16",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextdeveloper/blob/e93a62d3332f58852a1f8bfc2277993b475e0519/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.4.5",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextdeveloper/blob/e93a62d3332f58852a1f8bfc2277993b475e0519/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9.9",
        "target": "3.10.2, after verification",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextdeveloper/blob/e93a62d3332f58852a1f8bfc2277993b475e0519/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "17 (pilot image major)",
        "target": "Proposed 18.7",
        "latest": "19.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextdeveloper/blob/main/compose.yaml",
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.4.5",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      },
      {
        "name": "PostgreSQL",
        "observed": "17 (pilot image major)",
        "latest": "19.0",
        "license": "PostgreSQL License",
        "sourceUrl": "https://github.com/human-centered-computing/nextdeveloper/blob/main/compose.yaml"
      }
    ]
  },
  "nextdocs": {
    "purposeKey": "roadmap.purpose.nextdocs",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextDocs/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextflow": {
    "purposeKey": "roadmap.purpose.nextflow",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextFlow/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextform": {
    "purposeKey": "roadmap.purpose.nextform",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextForm/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextid": {
    "purposeKey": "roadmap.purpose.nextid",
    "kind": "identity",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextID/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextid/pull/5",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextid/blob/1ed3618e771a33ce0909c5afdd2de516e9205b18/identity/nextid/Dockerfile.core",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Keycloak",
        "observed": "26.8.2",
        "target": "Verify Java 25 support in the pinned Core/product build before changing it",
        "latest": "26.8.2 at the check date",
        "sourceUrl": "https://github.com/human-centered-computing/nextid/blob/1ed3618e771a33ce0909c5afdd2de516e9205b18/core.lock",
        "candidate": "26.8.2"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextid/blob/23f4955abd2c41c11bab84857bbcfaf5940a0838/identity/nextid/Dockerfile.core",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "16",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Keycloak",
        "observed": "26.8.2",
        "latest": "26.8.2",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core"
      }
    ]
  },
  "nextintegration": {
    "purposeKey": "roadmap.purpose.nextintegration",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextIntegration/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextknowledge": {
    "purposeKey": "roadmap.purpose.nextknowledge",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextKnowledge/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextlog": {
    "purposeKey": "roadmap.purpose.nextlog",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLog/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextlog/pull/2",
    "technology": [
      {
        "name": "Java",
        "observed": "25",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextlog/blob/76f59d727e176c33bdb443dc973dce3e39e6ad8f/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.0",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextlog/blob/76f59d727e176c33bdb443dc973dce3e39e6ad8f/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextlog/blob/efc547a0822d7206f1096beb54cc3ac8e50972fc/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.0",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextmessage": {
    "purposeKey": "roadmap.purpose.nextmessage",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextMessage/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextmonitor": {
    "purposeKey": "roadmap.purpose.nextmonitor",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextMonitor/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextnotify": {
    "purposeKey": "roadmap.purpose.nextnotify",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextNotify/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextorg": {
    "purposeKey": "roadmap.purpose.nextorg",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextOrg/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextorg/pull/2",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextorg/blob/6cf8c2656944c60586d80197e7936848ea1815e9/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextorg/blob/6cf8c2656944c60586d80197e7936848ea1815e9/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextorg/blob/6cf8c2656944c60586d80197e7936848ea1815e9/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextperson": {
    "purposeKey": "roadmap.purpose.nextperson",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextPerson/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextproject": {
    "purposeKey": "roadmap.purpose.nextproject",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextProject/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextproject/pull/3",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextproject/blob/c2d1bd042175e9dc1edcd9ecfbbeffbd1b3c9a80/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextproject/blob/c2d1bd042175e9dc1edcd9ecfbbeffbd1b3c9a80/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextproject/blob/4b12cb3f1890508c54e7c332fb9a93671cd09940/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextreport": {
    "purposeKey": "roadmap.purpose.nextreport",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextReport/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextresult": {
    "purposeKey": "roadmap.purpose.nextresult",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextResult/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextresult/pull/2",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextresult/blob/971ba1ba1393bf434d97e9da9191f6333cd63625/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextresult/blob/971ba1ba1393bf434d97e9da9191f6333cd63625/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextresult/blob/971ba1ba1393bf434d97e9da9191f6333cd63625/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextrole": {
    "purposeKey": "roadmap.purpose.nextrole",
    "kind": "python",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextRole/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [
      {
        "name": "Python build/runtime image",
        "observed": "3.13-alpine",
        "target": "Keep current pin pending compatibility review",
        "latest": "Not independently assessed",
        "sourceUrl": "https://github.com/human-centered-computing/nextrole/blob/d3c088cb93166e9e52325a1330db03f26eb72a57/service/Dockerfile",
        "candidate": null
      }
    ],
    "components": []
  },
  "nextsearch": {
    "purposeKey": "roadmap.purpose.nextsearch",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextSearch/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextstorage": {
    "purposeKey": "roadmap.purpose.nextstorage",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextStorage/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": [
      {
        "name": "Storage engine",
        "observed": "Not verified in the sampled repository; a candidate or integration description is not a deployed pin",
        "latest": "Not assessed",
        "license": "Verify against the selected artifact",
        "sourceUrl": "https://github.com/human-centered-computing/nextstorage"
      }
    ]
  },
  "nexttask": {
    "purposeKey": "roadmap.purpose.nexttask",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextTask/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextview": {
    "purposeKey": "roadmap.purpose.nextview",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextView/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextvoice": {
    "purposeKey": "roadmap.purpose.nextvoice",
    "kind": "java",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextVoice/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextvoice/pull/3",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextvote": {
    "purposeKey": "roadmap.purpose.nextvote",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextVote/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextarchitecture": {
    "purposeKey": "roadmap.purpose.nextarchitecture",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextArchitecture/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextcollect": {
    "purposeKey": "roadmap.purpose.nextcollect",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextCollect/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextconfig": {
    "purposeKey": "roadmap.purpose.nextconfig",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextConfig/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextcouncil": {
    "purposeKey": "roadmap.purpose.nextcouncil",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextCouncil/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextdesign": {
    "purposeKey": "roadmap.purpose.nextdesign",
    "kind": "frontend",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextDesign/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextdesign/pull/7",
    "technology": [
      {
        "name": "Angular core",
        "observed": "21.2.17 (CLI 21.2.15)",
        "target": "22.3.2",
        "latest": "22.3.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/d4a25dece1f674f8a3fff6279d118e3fcb7b6703/package-lock.json",
        "candidate": "22.3.2"
      },
      {
        "name": "Node.js build image",
        "observed": "22-alpine",
        "target": "Set when checking Angular 22 compatibility",
        "latest": "Not independently assessed in this file",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/d4a25dece1f674f8a3fff6279d118e3fcb7b6703/Dockerfile",
        "candidate": "26.14.0 LTS"
      },
      {
        "name": "Nginx",
        "observed": "1.27-alpine",
        "target": "1.30.8",
        "latest": "1.30.8 stable",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/4631ac3c9e96a936c102e4e419dfcbcef1ef0206/Dockerfile",
        "candidate": "1.30.8"
      },
      {
        "name": "Angular CLI",
        "observed": "21.2.15",
        "target": "22.3.0",
        "latest": "22.3.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/4631ac3c9e96a936c102e4e419dfcbcef1ef0206/package-lock.json",
        "candidate": "22.3.0"
      },
      {
        "name": "Angular Material / CDK",
        "observed": "21.2.14",
        "target": "22.3.2",
        "latest": "22.3.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/4631ac3c9e96a936c102e4e419dfcbcef1ef0206/package-lock.json",
        "candidate": "22.3.2"
      },
      {
        "name": "TypeScript",
        "observed": "5.9.3",
        "target": "6.0.3",
        "latest": "7.0.2 (outside Angular 22 compatibility)",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/4631ac3c9e96a936c102e4e419dfcbcef1ef0206/package-lock.json",
        "candidate": "6.0.3"
      }
    ],
    "components": [
      {
        "name": "Angular Material and CDK",
        "observed": "21.2.14",
        "latest": "22.3.2",
        "license": "MIT",
        "sourceUrl": "https://github.com/human-centered-computing/nextdesign/blob/d4a25dece1f674f8a3fff6279d118e3fcb7b6703/package-lock.json"
      }
    ]
  },
  "nextdevops": {
    "purposeKey": "roadmap.purpose.nextdevops",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextDevOps/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nexthuman": {
    "purposeKey": "roadmap.purpose.nexthuman",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextHuman/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [
      {
        "name": "Java",
        "observed": "21 in NextCode snapshot",
        "target": "25 LTS once canonical source is verified",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextcode/blob/225a5f4b7d583eed268b1c835321629b33076485/NextHuman/pom.xml",
        "candidate": null
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.4.5 (NextCode snapshot; standalone pin not verified)",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nexthumancenteredtransformationarchitect": {
    "purposeKey": "roadmap.purpose.nexthumancenteredtransformationarchitect",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextHumanCenteredTransformationArchitect/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextledger": {
    "purposeKey": "roadmap.purpose.nextledger",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLedger/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": [
      {
        "name": "CometBFT",
        "observed": "v0.40.0",
        "latest": "v0.40.0, upstream latest label at check",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextLedger-Core"
      }
    ]
  },
  "nextopensource": {
    "purposeKey": "roadmap.purpose.nextopensource",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextOpenSource/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextroadmap": {
    "purposeKey": "roadmap.purpose.nextroadmap",
    "kind": "documents",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextRoadmap/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextsecurity": {
    "purposeKey": "roadmap.purpose.nextsecurity",
    "kind": "unverified",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextSecurity/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [],
    "components": []
  },
  "nextvoicecenter": {
    "purposeKey": "roadmap.purpose.nextvoicecenter",
    "kind": "java",
    "sharedWith": "NextVoice",
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextVoice/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextvoice/pull/3",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextvoiceresponse": {
    "purposeKey": "roadmap.purpose.nextvoiceresponse",
    "kind": "java",
    "sharedWith": "NextVoice",
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextVoice/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": "https://github.com/human-centered-computing/nextvoice/pull/3",
    "technology": [
      {
        "name": "Java",
        "observed": "21",
        "target": "25 LTS",
        "latest": "27 latest major; 25 latest LTS",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/backend/pom.xml",
        "candidate": "25.0.5.1 LTS"
      },
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "target": "Validate a supported version with Java 25",
        "latest": "Not assessed for this module",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/backend/pom.xml",
        "candidate": "3.5.16"
      },
      {
        "name": "Maven",
        "observed": "3.9 (Docker build line)",
        "target": "3.10.2",
        "latest": "3.10.2",
        "sourceUrl": "https://github.com/human-centered-computing/nextvoice/blob/e796dee3434ec32e299820d39aed14efdf751ed2/Dockerfile",
        "candidate": "3.10.2"
      },
      {
        "name": "PostgreSQL",
        "observed": "Not verified",
        "target": "18.7",
        "latest": "19.0",
        "sourceUrl": null,
        "candidate": "18.7"
      }
    ],
    "components": [
      {
        "name": "Spring Boot",
        "observed": "3.5.16",
        "latest": "4.2.0",
        "license": "Apache-2.0",
        "sourceUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-INVENTORY.md"
      }
    ]
  },
  "nextsupport": {
    "purposeKey": "roadmap.purpose.nextsupport",
    "kind": "python",
    "sharedWith": null,
    "assessedOn": "2026-12-04",
    "technologyUrl": "https://github.com/human-centered-computing/nextroadmap/blob/main/NextSupport/TECHNOLOGY-VERSIONS.md",
    "candidateUrl": null,
    "technology": [
      {
        "name": "Python build/runtime image",
        "observed": "3.13-alpine",
        "target": "Keep current pin pending compatibility review",
        "latest": "Not independently assessed",
        "sourceUrl": "https://github.com/human-centered-computing/nextsupport/blob/fcae48ad27a57e9da013bec40dfd1de91eaf182d/service/Dockerfile",
        "candidate": null
      }
    ],
    "components": []
  }
};
export function moduleProfile(id: string): ModuleProfile | null {
  return Object.hasOwn(MODULE_PROFILES, id) ? MODULE_PROFILES[id] : null;
}
