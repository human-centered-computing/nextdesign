# syntax=docker/dockerfile:1
FROM node:26-alpine@sha256:0b8e30cad39525bc7475b098af04fae90f37a981945a51bc129288087ec9129f AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY angular.json tsconfig*.json ./
COPY packages ./packages
COPY public ./public
COPY branding ./branding
ARG NEXTDESIGN_BRANDING=default
RUN case "$NEXTDESIGN_BRANDING" in \
      default) ;; \
      harran|sanliurfa|hochschule-rheinmain|siverek|hacettepe) \
        cp "branding/$NEXTDESIGN_BRANDING/profile.json" public/assets/institution-branding.json; \
        if [ -d "branding/$NEXTDESIGN_BRANDING/assets" ]; then \
          cp -R "branding/$NEXTDESIGN_BRANDING/assets/." public/assets/; \
        fi ;; \
      *) echo "Unsupported NextDesign branding profile" >&2; exit 1 ;; \
    esac
COPY src ./src
COPY platform ./platform
COPY scripts ./scripts
ARG NEXTDESIGN_REVISION=local
# Runtime settings are JSON, not compiler output. Validate the source, then
# copy it directly into the runtime image after the Angular bundle.
RUN node -e 'JSON.parse(require("node:fs").readFileSync("public/assets/runtime-config.json", "utf8"))' \
    && npm run build \
    && printf '{"provider":"nextdesign","revision":"%s"}\n' "$NEXTDESIGN_REVISION" > dist/nextdesign/browser/assets/frontend-version.json

FROM nginx:stable-alpine@sha256:8eb04fe3b385090e9aa02961f77398ad09b6bf33ab07f6669a5bb7acce22c0d3 AS runtime
ENV NGINX_ENVSUBST_FILTER="^(NEXTROLE_API_URL|NEXTSUPPORT_API_URL|NEXTLOG_API_URL|NEXTVOICE_API_URL|NEXTORG_API_URL|NEXTNOTIFY_API_URL)$"
ENV NEXTNOTIFY_API_URL=http://hcc-nextnotify-api:8098
ENV NEXTORG_API_URL=http://hcc-nextorg-api:8101 NEXTVOICE_API_URL=http://hcc-nextvoice-api:8099
ENV NEXTROLE_API_URL=http://hcc-nextrole-api:8096 NEXTSUPPORT_API_URL=http://hcc-nextsupport-api:8197 NEXTLOG_API_URL=http://hcc-nextlog-api:8095
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/nextdesign/browser /usr/share/nginx/html
COPY --from=build /app/public/assets/runtime-config.json /usr/share/nginx/html/assets/runtime-config.json
COPY native /opt/nextdesign/native
COPY --from=build /app/public/assets/nextdesign /opt/nextdesign/theme
ARG NEXTDESIGN_REVISION=local
ARG NEXTDESIGN_BRANDING=default
LABEL org.nextdesign.branding=$NEXTDESIGN_BRANDING
LABEL org.opencontainers.image.revision=$NEXTDESIGN_REVISION
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 CMD wget -qO- http://127.0.0.1/health >/dev/null || exit 1
LABEL org.opencontainers.image.source="https://github.com/human-centered-computing/nextdesign"

