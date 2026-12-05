# NextRole — Grundlagenplan

> Übersetzungsstatus: KI-unterstützter Entwurf, menschliche Sprachprüfung ausstehend.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan-ID:** NROLE-01

**Status:** Vorgeschlagen / zurückgestellt – nur Planung.

**Entwurfsreferenz:** [Bestehender Arbeitsbereich NextRole](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextRole).

## Was und warum
Begrenzte Rollenzuweisungen und Funktionstrennung über Projekte, individuelle menschliche Entscheidungen und unabhängige Prüfer.

## Geplante Arbeit (nicht begonnen)
1. NextRole/Core-Verträge, Rollen-IDs, Ressourcen-/Aktions-/Projektumfang, Ablauf, Delegation, Widerruf und Interessenkonflikte.
2. NextDeveloper-Rollen auf begrenzte Rechte abbilden ohne Admin-, Protected-Branch- oder Produktionsrechte; menschliche Endfreigabe von KI-Belegen trennen.
3. Autorisierungsprüfungen an Dienstgrenzen und unabhängige Negativtests planen.

## Voraussetzungen und Abnahme
Menschliche Autorisierung, Verantwortlicher, genehmigter Umfang, Abhängigkeits- und Datenschutzprüfung, unabhängige Prüfung und synthetische Testdaten.
- Falsches Projekt, abgelaufene/widerrufene/unerlaubte Rechte, Selbstfreigabe, Eskalation, Konflikte ablehnen; bei nicht verfügbarer Autorität geschlossen.
- Unabhängige Prüfer/Freigeber und Auditbelege an synthetischen Aufgaben zeigen; Entwurf ist kein laufendes Gate.

## Ergebnis und nächster Schritt
Bestehende Architekturdokumentation geprüft. Kein Code, Dienst, Konfiguration, Zugriffsrecht, Deployment oder tatsächlicher Abnahmetest hier genehmigt oder behauptet. Künftige Umsetzung und Belege mit dem Plan verknüpfen. [Grundlagenreihenfolge](../NextLife-Framework/README.md).

## 2026-12-01 — all-module catalog delivery

45 declared modules / 229 permission contracts; local Docker verification completed. Planned permissions are not implemented services. [Current analysis](ANALYSIS.md) · [Requirement/source/test evidence](DELIVERY-EVIDENCE.md). Eleven service regressions and the shared 41-test frontend suite pass. Independent review, main merge and production release remain pending.
