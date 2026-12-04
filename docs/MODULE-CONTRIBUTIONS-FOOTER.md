# Module contributions footer

The Angular shell opens a module-scoped page, and the shared native design bundle adds the same link on supported native module routes. The page intentionally does not read the existing raw contribution registry or assemble a public report from hidden data.

## Integration contract (not currently deployed)

- `GET /api/nextcontribution/visible/module/{moduleId}`: a server-authorized projection, shaped as `{ moduleId, items: [{ id, title, displayContributor? }] }`. NextContribution must enforce tenant, scope, current contributor choice and Next Ethics rules before returning fields. Derive tenant and viewer from trusted application context, not the path.
- `GET /api/nextreport/visible/contribution/module/{moduleId}`: authorized and published institutional summaries relevant to this module, shaped as `{ moduleId, items: [{ id, title, reportId }] }`. NextReport owns publication, authorization and report detail. No drafts, hidden contributors, private counts or unrestricted registry access. Before enabling, configure NextReport routing and its report detail selector.
- Unavailable and unauthorized endpoints show an unavailable state, not invented data. Empty eligible results are distinct. The initial page follows the portal's sign-in gate; signed-out public viewing requires separate public routes and approved projections. Deploy only after the relevant service reviews if intended for users.

The current NextContribution repository does not expose the required visibility projection; NextReport's standalone repository is documentation-only at this observation. This draft is the UI and integration contract, not evidence that live services serve these results.

## Project and cross-institution scope

The NextProject detail links to the same NextContribution view with `?project={id}`; link navigation does not grant project or contribution access. Both projection responses echo the validated `projectId` when scoped. The service rejects missing/mismatched project authorization and filters before returning any data. Source record IDs must be unique across approved participating institutions; a safe optional `displayInstitution` labels each visible contribution or published report. Never infer private affiliations, associate records by display name, or expose counts for excluded institutions. For project scope, contribution types are not limited to code and may include approved fieldwork, analysis, testing, consultation or other project deliverables. Other institutions' eligible results are available only under explicitly authorized cross-institution exchange. NextProject does not store or duplicate contribution records; NextReport owns approved report publication.
