# Module contributions and human-centered results

The shared top bar exposes **Contribute** for the current module (`Katkı`, hint `Katkı için tıklayınız` in Turkish), including when viewing that module's contribution or result page. `/home` represents NextLife. The active module name/category and Human-Centered Computing organization link appear in the sidebar footer; the organization opens in a new tab. Native product adapters preserve existing forms and event handlers.

Every NextRoadmap card links separately to:

- `/module-contributions/:moduleId`: the existing disclosure-limited contribution view, describing contributors and their contributions where a visible projection exists. Permission/service failures remain unavailable rather than becoming empty records. Raw registry data is not exposed as a fallback.
- `/module-results/:moduleId`: an independent **NextResult / Human-Centered Development** page for that module. It requires `nextresult.view`, validates response module identity, and separates baseline, expected benefit, observed change and self-reported outcome records. It is not an institution-wide results list relabeled with a module name.

The NextResult read endpoint is `/api/nextresult/modules/:moduleId/results?page=0`. Its existing ingestion contract accepts NextVoice usefulness events only, so NextVoice and its linked center/response workspaces may read that stream. Other modules explicitly show that their result source is not connected. Missing narratives are unrecorded, scores remain self-reports, and neither contribution counts nor scores are called independently verified human benefit. No outcomes or contributors are invented.

Tests cover module link destinations, module context after navigation, projection identity/score/date boundaries, existing authorization guards, and native shell form/node preservation. Backend tests independently cover module/institution/role boundaries and existing ingestion/migration behavior.
