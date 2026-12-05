# NextOrg — Institutions- und Einheitenplan

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

2026-12-01 · NORG-A01 · Institutions-API und gemeinsame NextLife-Verwaltung wurden lokal getestet. Unabhängige Abnahme und Produktionsfreigabe stehen aus. Der frühere NORG-A01-Ausgangsstand bleibt erhalten.

Institutionen besitzen stabile UUIDs; jede Einheit verweist auf ihre Institution. Harrans akademische, administrative und Programmdaten liegen in NextConfig: eine Institution, 402 Hierarchieeinträge, 382 auswählbare Ziele. NextID/NextRole vergibt getrennte Rechte für Lesen, Erstellen, Ändern, Deaktivieren und dauerhaftes Löschen. Löschen verlangt einen inaktiven Datensatz ohne abhängige Einheiten und mit aktueller Revision. Mitgliedschaft gewährt keine automatische Berechtigung.

Die gemeinsame Oberfläche liegt unter `/nextorg` im NextLife-Portal; Backends bleiben unabhängige Docker-Dienste. Als Nächstes folgen optionale NextVoice-Zielauswahl mit zentralem Institutionspool sowie Neustart/Wiederherstellung, Isolation, Barrierefreiheit und unabhängige Prüfung. Mitgliedschaften, Personenintegration und gemessener menschlicher Nutzen sind noch nicht abgeschlossen.

[Canonical analysis and evidence](ANALYSIS.md) · [Shared routing / NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) · [Product PR #1](https://github.com/human-centered-computing/nextorg/pull/1) · [NextLife PR #4](https://github.com/human-centered-computing/nextlife/pull/4) · [NextConfig PR #6](https://github.com/human-centered-computing/nextconfig/pull/6)

AI-assisted translation; human language review pending. Local technical verification does not establish production readiness or measured human benefit.
