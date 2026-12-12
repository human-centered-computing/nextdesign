# Institution appearance
NextDesign owns institution-specific display assets. The default build uses public/assets. An institution build overlays only its reviewed presentation assets on those defaults; Harran currently shares the default logos, movie, and JPEG poster and adds its PNG poster. If these diverge, put the replacement in the profile, not a deployment repo.
Select `NEXTDESIGN_BRANDING=harran` at image build time. NextConfig continues to supply deployment addresses, authentication and service settings; it does not own presentation assets. Never put runtime credentials, user data, or service exports in a branding profile.

Available profiles: `harran`, `sanliurfa`, `hochschule-rheinmain`, `siverek`, and `hacettepe`. The last four use shared design assets until dedicated artwork is approved. Profiles are not deployments. Publish an institution variant manually from the frontend workflow; this does not deploy it.
