# NextIntegration — Grundlagenplan

> Übersetzungsstatus: KI-unterstützter Entwurf, menschliche Sprachprüfung ausstehend.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan-ID:** NINT-01

**Status:** Vorgeschlagen / zurückgestellt – nur Planung.

**Entwurfsreferenz:** [Bestehender Arbeitsbereich NextIntegration](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextIntegration).

## Was und warum
Portable Schnittstellen und Zuordnungen für GitHub-zuerst, später lokale und NextLife-Dienste.

## Geplante Arbeit (nicht begonnen)
1. Interne/externe Grenzen, versionierte API-/Ereignisschemata, Datenverantwortung, stabile IDs und Anbieterzuordnung inventarisieren.
2. Authentifizierte Minimumrechte-Adapter, Retry-/Zeitgrenzen, Replay-Schutz und Kompatibilität planen; keine unerlaubte Datenkopie.
3. Fail-closed-Degradation, kontrollierten bidirektionalen Abgleich, Migration und Rollback ohne Überschreiben der Historie definieren.

## Voraussetzungen und Abnahme
Menschliche Autorisierung, Verantwortlicher, genehmigter Umfang, Abhängigkeits- und Datenschutzprüfung, unabhängige Prüfung und synthetische Testdaten.
- Mock-GitHub und lokaler Adapter nutzen denselben Vertrag; Retries duplizieren weder Arbeit noch Zuordnung, unerlaubter Zugriff/Version abgelehnt.
- Offline und Abgleich erhalten Quellzeitstempel und Konflikte; vor echtem Konnektor testen.

## Ergebnis und nächster Schritt
Bestehende Architekturdokumentation geprüft. Kein Code, Dienst, Konfiguration, Zugriffsrecht, Deployment oder tatsächlicher Abnahmetest hier genehmigt oder behauptet. Künftige Umsetzung und Belege mit dem Plan verknüpfen. [Grundlagenreihenfolge](../NextLife-Framework/README.md).
