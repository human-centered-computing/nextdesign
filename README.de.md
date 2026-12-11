[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **Zentrales Frontend:** Anwendungsseiten liegen unter `platform/src`, die gemeinsame Oberfläche unter `src`, Stile unter `packages` und native Oberflächen unter `native`. [Bereitstellung](docs/FRONTEND-RELEASE.md).

# NextDesign — Gemeinsames NextLife Angular Theme & UI-Template

[Ablauf und Algorithmus (Englisch)](docs/WORKFLOW.md)

> **Status:** Lokaler Angular-Prototyp und gemeinsames Theme-Paket (`@hcc/nextdesign-theme`). Noch nicht in `human-centered-computing/nextdesign` oder `human-centered-computing/nextlife` zusammengeführt. Geplante Module aus dem lokalen `NextConfig`-Katalog sind Dokumentationsgerüste, keine aktiven Dienste.

## Zweck

NextDesign bietet eine einheitliche, menschenzentrierte Design-Grundlage und eine wiederverwendbare Angular-Shell-Vorlage, damit jedes unabhängige Modul im **NextLife**-Ökosystem dasselbe Theme, Barrierefreiheitsniveau und mehrsprachige/RTL-Layout nutzt.

## Lokal starten

```bash
npm install
npm start
```

## Mit Docker starten

```bash
docker compose up -d --build
```

## Lizenz

Lizenziert unter der **GNU Affero General Public License v3.0 (AGPL-3.0)**. Siehe [LICENSE](LICENSE).

## NextLife-Integration — lokaler Pilot

Das Modul ist unter `/nextshield` in der gemeinsamen NextLife-Oberfläche in vier Sprachen verfügbar. Browseranfragen benötigen ein RS256-NextID-Zugriffstoken mit Zielgruppe `nextshield-api`, konfigurierter `institution_id` und Rolle `nextshield.view`. Konfigurieren Sie `NEXTSHIELD_ISSUER`, `NEXTSHIELD_JWKS_URL` und `NEXTSHIELD_INSTITUTION_ID`. Das gemeinsame Dienstgeheimnis bleibt ausschließlich bei vertrauenswürdigen NextAI-Aufrufen. Sitzungen sind an ihren authentifizierten Eigentümer gebunden; andere Benutzer oder Dienste können sie auch mit den Sitzungsschlüsseln nicht wiederherstellen. Kein Dienstgeheimnis gelangt in den Browser. [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield). Die Texterkennung bleibt unvollständig; keine Produktionsfreigabe.

Die PII-Shield-Prüfung führte zu TXT/CSV/TSV/MD-Import, manueller Maskierung ausgewählter Texte, einem privaten benutzergebundenen Verzeichnis und dem dreistufigen Ablauf. Unabhängig implementiert, ohne Code- oder Assetkopien. [Referenz](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709). PDF/DOCX/UDF/OCR und NER sind geplant. Das Verzeichnis wird nicht an externe Modelle gesendet oder von dieser Oberfläche dauerhaft gespeichert.

## API-Dokumentationsportal und Datenschutz

Versionierte API-Dokumente und Leitfäden stehen unter `/nextdeveloper/<modul-id>`, etwa `/nextdeveloper/nextai`; `/nextdeveloper/docs` listet die Institutionsmodule. NextRoadmap verlinkt jedes Modul. Das Portal zeigt Quellrevision, Sprachfallback, lokale Downloads und fehlende API-Verträge ausdrücklich an. Es führt keine Beispiele aus und erteilt keine API-Rechte. Externe NextAI-Maskierung ist verpflichtend; interne Maskierung ist eine Verwaltungseinstellung. Pause, externe Freigabe und Grenzen gelten auch für ältere Assistenzendpunkte. [API-Nutzung, Englisch](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md).
