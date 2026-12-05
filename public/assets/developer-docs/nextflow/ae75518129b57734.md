# NextFlow — Grundlagenplan

> Übersetzungsstatus: KI-unterstützter Entwurf, menschliche Sprachprüfung ausstehend.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan-ID:** NF-01

**Status:** Vorgeschlagen / zurückgestellt – nur Planung.

**Entwurfsreferenz:** [Bestehender Arbeitsbereich NextFlow](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextFlow).

## Was und warum
Dauerhafte konfigurierbare Orchestrierung ohne doppelte Projektautorität oder Modellanbieterbindung.

## Geplante Arbeit (nicht begonnen)
1. Java-Zustandsmaschine und dauerhafte Workflow-Kandidaten per ADR vergleichen; Neustart, Timing, Portabilität, Kosten und Wartung.
2. Versionierte Übergänge, Aufgabenreferenzen, unveränderliche Entscheidungen, begrenzte Retries, idempotente Events/Outbox und menschliche Prüfstellen.
3. Kontrollierte Stornierung, Pause, Eskalation, Abgleich nach Ausfall; fehlgeschlagene oder offene Prüfung nie automatisch weiterleiten.

## Voraussetzungen und Abnahme
Menschliche Autorisierung, Verantwortlicher, genehmigter Umfang, Abhängigkeits- und Datenschutzprüfung, unabhängige Prüfung und synthetische Testdaten.
- Nach Neustart erholen, Replay/falsche Reihenfolge ablehnen, Auditspur bewahren, bei fehlenden Voraussetzungen blockieren.
- Unabhängige synthetische Tests: fehlgeschlagene/veraltete Freigaben können nicht fortschreiten; Anbieterwechsel ändert Regeln nicht.

## Ergebnis und nächster Schritt
Bestehende Architekturdokumentation geprüft. Kein Code, Dienst, Konfiguration, Zugriffsrecht, Deployment oder tatsächlicher Abnahmetest hier genehmigt oder behauptet. Künftige Umsetzung und Belege mit dem Plan verknüpfen. [Grundlagenreihenfolge](../NextLife-Framework/README.md).
