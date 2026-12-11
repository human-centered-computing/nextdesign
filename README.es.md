[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **Espacio central del frontend:** las pantallas de NextLife están en `platform/src`, el armazón compartido y Theme Studio en `src`, los estilos reutilizables en `packages` y los frontends nativos independientes en `native`. Compila y publica este repositorio una sola vez para actualizar a todos sus consumidores. Consulta [configuración de publicación](docs/FRONTEND-RELEASE.md).

# NextDesign — Tema compartido de NextLife y plantilla de interfaz en Angular

[Flujo de trabajo y algoritmo (inglés)](docs/WORKFLOW.md)

> **Estado:** prototipo Angular local y paquete de tema compartido (`@hcc/nextdesign-theme`). Aún no integrado en `human-centered-computing/nextdesign` ni `human-centered-computing/nextlife`. Los módulos planificados del `NextConfig` local son documentación preliminar, no servicios backend activos.

## Propósito

NextDesign aporta una base visual coherente y centrada en las personas, y una plantilla reutilizable de armazón Angular. Así, los módulos independientes de **NextLife** comparten tema, garantías de accesibilidad, flujos con teclado y diseño multilingüe y de derecha a izquierda.

## Funciones principales

- **Tema compartido (`packages/theme/`):** propiedades CSS canónicas (`--nd-*`), alias heredados compatibles `--nl-*`, cuatro marcas (`nextlife`, `anatolia`, `civic`, `cobalt`), tres modos `light`, `dark`, `high-contrast` (WCAG AAA) y dos densidades `comfortable` y `compact`.
- **Armazón Angular (`src/app/nextdesign/layout/`):** barra lateral de iconos plegable, panel móvil deslizante, módulos fijados o favoritos, barra superior esmerilada con rutas dinámicas, paleta de comandos `Ctrl+K` para los 46 módulos y panel de actividad.
- **Multilingüe y RTL:** recursos JSON externos (`en`, `tr`, `de`, `ar`), inglés como alternativa y propiedades lógicas de CSS para reflejar automáticamente el diseño en árabe (`dir="rtl"`).
- **Plantillas de referencia (`src/app/pages/`):** Portal Home (`/home`), Theme Studio (`/nextdesign`), NextVoice (`/nextvoice`), directorio NextOrg (`/nextorg`), flujo de doce funciones NextDeveloper (`/nextdeveloper`) y rutas estándar `/:moduleId`.

## Ejecución local

```bash
npm install
npm start
```

## Ejecución con Docker

```bash
docker compose up -d --build
```

## Pruebas y verificación de la compilación

```bash
npm test -- --watch=false
npm run build
```

## Licencia

Licencia **GNU AGPL-3.0**. Consulta [LICENSE](LICENSE).

## Integración con NextLife: piloto local

NextLife expone el módulo en `/nextshield` mediante el armazón común y su interfaz en cuatro idiomas. El navegador usa un token NextID RS256 con audiencia `nextshield-api`, el `institution_id` configurado y la función exacta `nextshield.view`. Configura `NEXTSHIELD_ISSUER`, `NEXTSHIELD_JWKS_URL` y `NEXTSHIELD_INSTITUTION_ID`. Solo llamadas fiables de NextAI pueden usar tokens de servicio. Las sesiones, incluida la reutilización al codificar, decodificación y eliminación, pertenecen a su titular autenticado. Otro usuario o servicio no puede restaurar una sesión ajena ni con su capacidad. No llegan secretos de servicio al navegador. Consulta la versión fijada en [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield). Sigue siendo un piloto incompleto de detección de texto; no implica aprobación para producción.

La revisión de PII-Shield inspiró la importación TXT/CSV/TSV/MD, el enmascaramiento manual del texto seleccionado, un diccionario privado de tokens solo para su titular y el proceso de tres pasos. Las adaptaciones se escribieron de forma independiente, sin copiar código ni recursos. [Versión de referencia](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709). PDF/DOCX/UDF/OCR y NER siguen previstos. La interfaz no guarda el diccionario ni lo envía a un modelo externo.

## Portal de API y política de privacidad

Las guías y versiones de API están en `/nextdeveloper/<module-id>` (por ejemplo `/nextdeveloper/nextai`); `/nextdeveloper/docs` enumera los módulos de la institución. NextRoadmap enlaza documentos de cada módulo. El portal muestra revisiones registradas, alternativa en el idioma original, descargas locales y un aviso si no se ha publicado un contrato de API. No ejecuta ejemplos ni concede permisos. El enmascaramiento externo de NextAI es obligatorio; el institucional es configurable. Los controles de pausa, acceso externo y tamaño se aplican también a la asistencia heredada. Consulta [uso de la API](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md).

### Piloto de NextSupport en línea

`/nextsupport?help=new` abre ayuda de IA basada en documentación. `module=<id>` conserva el módulo de origen desde el pie compartido o la guía. Cubre los 49 módulos configurados, sujetos a permisos aplicados por el servidor. El agente NextAI `support-ai` usa extractos autorizados de versiones fijadas; sin guía aprobada comunica falta de evidencia. Los extractos siguen accesibles si no hay generación. La interfaz ya no muestra el sistema de tickets cuya retirada autorizó su titular.

Configura `NEXTSUPPORT_API_URL` con la única API Java de NextSupport (`http://hcc-nextsupport-api:8197`). Todas las solicitudes `/api/nextsupport/` usan Java. Se retiraron Python, la dependencia de base y trabajador, el formulario de tickets y su cliente API. Los enlaces antiguos muestran ayuda en línea con un aviso; las lecturas y escrituras retiradas devuelven 410 a usuarios autorizados. Compila con Node 26. Consulta [operación de NextSupport](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md).
