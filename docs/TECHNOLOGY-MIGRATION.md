# Angular 22 and portal standards migration

Date: 2026-12-04. AI-assisted implementation; independent acceptance pending.

The requesting human authorized local updates and GitHub review branches against NextRoadmap SOFTWARE-STANDARDS.md, requested reliable current versions, and clarified that testing is on their computer with no live-server rollout.

## Change

Official Angular core/CLI and Material/CDK update migrations move the shared UI to Angular 22.3.2, CLI/build 22.3.0 and TypeScript 6.0.3. The migrations preserve previous eager change detection and XHR behavior explicitly; TypeScript path aliases now use relative paths without deprecated baseUrl. TypeScript 7 is excluded by Angular 22's supported >=6.0 <6.1 range.

All direct npm dependencies are exact; package-lock.json records the full resolved graph. Update keycloak-js 26.2.5, tslib 2.9.1, jsdom 31.0.1, Vitest 5.1.2 and Sass 1.108.2. Compatible npm audit fixes remove three detected findings. Node 26 LTS and stable Nginx images are pinned by immutable digest; CI uses Node 26. Actual container versions: Node 26.14.0 and Nginx 1.30.8.

The NextRoadmap page adds EN/TR/DE/AR resource labels for standards and the technology upgrade roadmap. English document links state EN; existing guards and catalog maturity are preserved. The new roadmap main link requires the corresponding NextRoadmap documentation PR to merge before UI release. Fix the existing landing video poster reference to the actual .jpg asset. Video/poster content matches the repository blobs; no media redesign.

## Actual local verification

- Linux Docker using the pinned Node 26 image: npm ci, 102 Angular tests in 21 files, 10 native tests and production Angular build passed.
- Dated npm audit after compatible fixes: zero known vulnerabilities. This is not a complete container/security audit.
- Production Docker image built. Existing smoke script verified health, root page, native-shell CSS/JS and frontend version metadata for the central frontend and NextDeveloper, NextContribution and NextLedger native image variants. Test containers were removed.
- On this Intel macOS host, the native Dart/Sass embedded process crashed before completing Angular build. The same source was tested successfully in Linux Docker; no claim that host-native npm test passed.

## Remaining checks and rollback

Authenticated browser navigation, live identity integration, mobile/RTL visual acceptance, accessibility review, independent review and release remain pending. Existing unit tests cover catalog/language logic but do not replace those checks. The previous institutional deployment pin was not changed. Restore the previous reviewed frontend image/source on a failed release; this migration does not modify databases.

The canonical [upgrade roadmap](https://github.com/human-centered-computing/nextroadmap/blob/main/NextLife-Framework/TECHNOLOGY-UPGRADE-PLAN.md) records remaining Spring/Core/database work separately from completed local checks.
