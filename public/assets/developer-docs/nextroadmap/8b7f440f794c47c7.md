# NextRoadmap

> Übersetzungsstatus: KI-unterstützter Entwurf, menschliche Sprachprüfung ausstehend.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Analyse- und Roadmap-Planungsmodul von NextLife für das gesamte HCC-Ökosystem.**

## Was ist NextRoadmap?

NextRoadmap ist das erste Modul für Analyse, Forschung und Planung: Es klärt vor der Umsetzungsfreigabe, was getan werden soll, warum es Menschen nützt, was bereits besteht, was fehlt, welche Open-Source-Komponenten wiederverwendet oder angepasst werden können und was eigenständig entwickelt werden muss. Gemeinsamer eigenständig gepflegter Planungsbereich auch für Projekte außerhalb von NextLife.

Jedes Projekt erhält einen eigenen Ordner mit Analyse, Anforderungen, Alternativen, Abhängigkeiten, Risiken, Meilensteinen, Entscheidungen und messbaren Nutzen- und Abnahmekriterien. Die Haupt-README ist Navigation, kein Ersatz für einzelne Analysen. Core, Upstream-Lizenzen, Lokalisierung und produktspezifisches Design werden hier geprüft.

**Aktuelle Phase: Analyse und Planung.** Privater GitHub-Dokumentationsbereich und vorgeschlagenes NextLife-Modul, keine implementierte Anwendung. Auch ein zusammengeführter Plan autorisiert keine Entwicklung; ein verantwortlicher Mensch prüft und genehmigt die Umsetzung ausdrücklich.

NextProject steuert autorisierte Ausführung; NextDeveloper koordiniert Softwarelieferung; NextContribution verifiziert Beiträge, NextAudit Belege und NextResult tatsächlichen menschlichen Nutzen. Code, Tests, Releases und Betrieb bleiben im eigenständigen Produkt-Repository. NextRoadmap ersetzt diese Systeme nicht und ist keine Laufzeitabhängigkeit. Englisch ist maßgeblich für Pläne, Anforderungen, Meilensteine und Beschlüsse; siehe [HCC-Dokumentationsstandard](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md).

## Analysestandards und Projektordner
NextRoadmap ist die einzige maßgebliche Projektanalysequelle. Ein stabiler Ordner je Projekt/Modul, für Revisionen wiederverwenden. Neue Hauptordner nur für tatsächlich neue unabhängige Projekte anlegen, Namen und IDs bewahren, hier verlinken und [Analysevorlage](templates/ANALYSIS.md) nutzen. Umsetzung bleibt im eigenen Repository; optionale Themen-, Beleg- und Entscheidungsdateien innerhalb desselben Ordners.

Jede Analyse erfasst Bedarf und Betroffene, beobachtete Ausgangslage mit Quelle/Revision/Datum, Umfang und Nichtziele, wiederverwendbare Core-/Upstream-Komponenten und Alternativen, eigene Anpassung und Lokalisierung, Architektur und Abhängigkeiten, Sicherheit, Datenschutz, Rechte, Barrierefreiheit, Lizenz, Kosten und Wartung, messbaren erwarteten Nutzen und Schadensindikatoren, Prioritäten, Reihenfolge und Abnahmetests, offene Belege/Unsicherheit, menschlich Verantwortliche, Rolle/Akteur und Prüfstatus. Repository-Befund, Vorschlag, getestete Funktion und belegte Wirkung unterscheiden. Exakte Quellen und Revisionen nutzen, Lücken ehrlich erfassen, Geschichte und KI-Hilfe dokumentieren, unabhängig prüfen und Umsetzung gesondert autorisieren. Keine Geheimnisse, privaten Belege, personenbezogenen Daten oder nicht veröffentlichten Schwachstellen.

## NextDeveloper-Analyst
Die [Analyst-Rolle](https://github.com/human-centered-computing/nextdeveloper/blob/main/agents/README.md) (Mensch, KI oder hybrid) verwendet NextRoadmap als maßgebliche Ein- und Ausgabe. Zuerst Standards, Projektordner, genehmigte Entscheidungen und autorisierte Quellen lesen. Denselben Ordner per begrenztem Branch/PR aktualisieren und frühere Entscheidungen/Belege erhalten. Neuer Ordner nur für neues autorisiertes Thema. Kein Ändern der Produktquellen, Rechtegewährung, Selbstfreigabe, unbeaufsichtigtes Merge oder Entwicklungsfreigabe. [Analyst-Vertrag](NextDeveloper/ANALYST-INTEGRATION.md).

## Projektpläne
| Projekt | Plan |
|---|---|
| NextDeveloper | [Implementierung der Softwarefabrik und offene Arbeit](NextDeveloper/README.md) · [Rollen und Arbeitsbereiche](NextDeveloper/ROLE-WORKSPACES.md) |
| NextCode | [Quell- und Revisionsverwaltung](NextCode/README.md) |
| NextAI | [Anbieterneutrale KI-Integration](NextAI/README.md) |
| NextProject | [Projektausführung und Lebenszyklus](NextProject/README.md) |
| NextContribution | [Beitragsverifikation und Blockchain](NextContribution/README.md) |
| NextAudit | [Unabhängige Verifikation](NextAudit/README.md) |
| NextResult | [Bewertung menschlichen Nutzens](NextResult/README.md) |
| NextSupport | [gemeinsame menschenzentrierte Bewertung bestehender Software; NSUP-A01](NextSupport/ANALYSIS.md) |
| Human-Centered Review Council | [Unabhängige Governance und Nutzenaufsicht (geplant)](Human-Centered-Review-Council/README.md) |
| NextCouncil | [Digitale Prüf- und Entscheidungsabläufe (Vorschlag)](NextCouncil/README.md) |

## Planungsablauf
1. Problem, Zielnutzen, Verantwortung, Abhängigkeiten, Umfang und Nichtziele im eigenen Ordner mit [Planvorlage](templates/PLAN.md) erfassen.
2. Alternativen, Risiken und messbare Abnahme prüfen; stabile Plan-ID, Entscheidungen und Revisionen dokumentieren.
3. Menschliche Umsetzungsgenehmigung separat; Plan/merge autorisiert nicht automatisch Code, Deployment, Ausgaben, Sichtbarkeit oder Release.
4. Issues, PRs und getestete Revisionen aus dem Produkt-Repository verlinken, Ergebnisse/Grenzen erfassen; Dokumentation ist kein Implementierungsabschluss.
5. Wirkung anhand von Belegen neu bewerten; Historie erhalten, genehmigten Umfang nicht still überschreiben.

Statusvokabular: **Proposed**, **Planned**, **Authorized**, **In progress**, **Blocked**, **Verified**, **Deferred**. Verified nur für konkret geprüfte Leistungen; ein gemergtes Architekturpapier ist kein Dienst. Blockaden und nächste Schritte erfassen. Keine Geheimnisse, privaten Belege, personenbezogenen Daten oder nicht veröffentlichten Schwachstellen; private Pläne bleiben zugriffsbeschränkt.

[HCC-Richtlinien](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md), [KI-Governance](https://github.com/human-centered-computing/.github/blob/main/AI-GOVERNANCE.md), [Beitragsstandards](https://github.com/human-centered-computing/.github/blob/main/CONTRIBUTION-STANDARDS.md) und projektspezifische Lizenzen beachten. Privates Repository, Veröffentlichung/Lizenzierung nach Prüfung; eigenes Material AGPL-3.0 vorbehaltlich Dritt- und Dokumentbedingungen.

## Grundlagen und Bereitschaft
Zusätzliche vorgeschlagene Voraussetzungen für Softwarefabrik und Aufsicht, keine Umsetzungsfreigabe.

| Projekt | Plan |
|---|---|
| NextLife-Framework | [Grundlagenplan](NextLife-Framework/README.md) |
| NextID | [Grundlagenplan](NextID/README.md) |
| NextRole | [Grundlagenplan](NextRole/README.md) |
| NextApproval | [Grundlagenplan](NextApproval/README.md) |
| NextTask | [Grundlagenplan](NextTask/README.md) |
| NextFlow | [Grundlagenplan](NextFlow/README.md) |
| NextIntegration | [Grundlagenplan](NextIntegration/README.md) |
| NextStorage | [Grundlagenplan](NextStorage/README.md) |
| NextLog | [Grundlagenplan](NextLog/README.md) |
| NextMonitor | [Grundlagenplan](NextMonitor/README.md) |
| NextVoice | [Grundlagenplan](NextVoice/README.md) |
| NextVote | [Grundlagenplan](NextVote/README.md) |

[Lieferbereitschaft NextDeveloper](NextDeveloper/DELIVERY-READINESS.md): Sicherheit, Entwicklererfahrung, Belege, Betriebskontinuität und Release-Anforderungen.

## Projektspezifisches Analyseregister (2026-11-27)
Jede Analyse im eigenen Projektordner nach Vorlage und HCC-Regeln. Register dient Navigation; Erkenntnisse/Kandidaten sind Vorschläge, keine Freigabe. NextRoadmap privat halten. [Core–Produkt-Anpassung](NextLife-Framework/CORE-PRODUCT-ANALYSIS.md) nach der beobachteten NextID-Trennung.

### Organisation und eigenständige Projekte

- [Human-Centered-Computing](Human-Centered-Computing/ANALYSIS.md)
- [NextRoadmap](NextRoadmap/ANALYSIS.md)
- [NextSecurity](NextSecurity/ANALYSIS.md) — [eigenständiger privater Arbeitsbereich](https://github.com/human-centered-computing/nextsecurity)
- [NextHumanCenteredTransformationArchitect](NextHumanCenteredTransformationArchitect/ANALYSIS.md) — [eigenständiger privater Arbeitsbereich](https://github.com/human-centered-computing/nexthumancenteredtransformationarchitect)
- [NextArchitecture](NextArchitecture/ANALYSIS.md) — [eigenständiger privater Arbeitsbereich](https://github.com/human-centered-computing/nextarchitecture)
- [NextDesign](NextDesign/ANALYSIS.md) — [eigenständiger privater Arbeitsbereich](https://github.com/human-centered-computing/nextdesign)
- [NextOpenSource](NextOpenSource/ANALYSIS.md) — [eigenständiger privater Arbeitsbereich](https://github.com/human-centered-computing/nextopensource)
- [NextDevOps](NextDevOps/ANALYSIS.md) — [eigenständiger privater Arbeitsbereich](https://github.com/human-centered-computing/nextdevops)
- [Human-Centered-Review-Council](Human-Centered-Review-Council/ANALYSIS.md)
- [NextCouncil](NextCouncil/ANALYSIS.md)
- [Tapetum-Framework](Tapetum-Framework/ANALYSIS.md)
- [Tapetum-Sentinel](Tapetum-Sentinel/ANALYSIS.md)
- [Human-Centered-Universe](Human-Centered-Universe/ANALYSIS.md)
- [PII-Shield](PII-Shield/ANALYSIS.md)
- [NextLife-Framework](NextLife-Framework/ANALYSIS.md)

### NextLife-Arbeitsbereiche (34)

- [NextConfig](NextConfig/ANALYSIS.md) — [eigenständiger privater Konfigurationsbereich](https://github.com/human-centered-computing/nextconfig)
- [NextID](NextID/ANALYSIS.md) — NextRole, NextOrg, NextPerson, NextLog
- [NextRole](NextRole/ANALYSIS.md) — NextID, NextApproval, NextAudit
- [NextApproval](NextApproval/ANALYSIS.md) — NextID, NextRole, NextFlow, NextLog
- [NextTask](NextTask/ANALYSIS.md) — NextID, NextRole, NextVoice, NextProject
- [NextFlow](NextFlow/ANALYSIS.md) — NextApproval, NextTask, NextIntegration
- [NextIntegration](NextIntegration/ANALYSIS.md) — NextID, NextRole, NextLog
- [NextStorage](NextStorage/ANALYSIS.md) — NextID, NextRole, NextArchive
- [NextLog](NextLog/ANALYSIS.md) — NextID, NextRole, NextMonitor, NextAudit
- [NextMonitor](NextMonitor/ANALYSIS.md) — NextLog, NextIntegration
- [NextAI](NextAI/ANALYSIS.md) — NextID, NextRole, NextAudit, NextDeveloper
- [NextDeveloper](NextDeveloper/ANALYSIS.md) — NextCode, NextAI, NextProject, NextContribution, NextAudit, NextResult
- [NextCode](NextCode/ANALYSIS.md) — NextDeveloper, NextID, NextRole
- [NextContribution](NextContribution/ANALYSIS.md) — NextDeveloper, NextCode, NextAudit, NextResult, NextID
- [NextAudit](NextAudit/ANALYSIS.md) — NextContribution, NextResult, NextLog, NextID, NextRole
- [NextLedger](NextLedger/ANALYSIS.md) — NextAudit, NextID, NextRole, NextConfig, NextData, NextStorage, NextApproval, NextCollect, NextContribution, NextVote, NextResult
- [NextResult](NextResult/ANALYSIS.md) — NextVoice, NextVote, NextProject, NextAudit
- [NextProject](NextProject/ANALYSIS.md) — NextVoice, NextTask, NextApproval, NextResult
- [NextVoice](NextVoice/ANALYSIS.md) — NextForm, NextTask, NextProject, NextResult
- [NextVote](NextVote/ANALYSIS.md) — NextID, NextRole, NextResult, NextForm
- [NextAgora](NextAgora/ANALYSIS.md) — Human-Centered-Universe, NextKnowledge, NextContribution
- [NextDocs](NextDocs/ANALYSIS.md) — NextStorage, NextSearch, NextApproval, NextArchive
- [NextCollect](NextCollect/ANALYSIS.md) — NextIntegration, NextData, NextStorage, NextConfig, NextRole, NextAudit
- [NextForm](NextForm/ANALYSIS.md) — NextID, NextData, NextVoice, NextVote
- [NextArchive](NextArchive/ANALYSIS.md) — NextDocs, NextStorage, NextSearch, NextAudit
- [NextData](NextData/ANALYSIS.md) — NextIntegration, NextRole, NextAudit
- [NextKnowledge](NextKnowledge/ANALYSIS.md) — NextSearch, NextDocs, NextAI
- [NextMessage](NextMessage/ANALYSIS.md) — NextID, NextRole, NextOrg, NextNotify
- [NextNotify](NextNotify/ANALYSIS.md) — NextIntegration, NextMessage, NextID
- [NextOrg](NextOrg/ANALYSIS.md) — NextID, NextRole, NextPerson
- [NextPerson](NextPerson/ANALYSIS.md) — Eigenständige Stelle für alle Personeninformationen aus autorisierten Quellen; Eigenzugriff, Herkunft und Berichtigung. · [next-person](https://github.com/human-centered-computing/next-person)
- [NextReport](NextReport/ANALYSIS.md) — NextView, NextData, NextResult, NextAudit
- [NextSearch](NextSearch/ANALYSIS.md) — NextDocs, NextStorage, NextData, NextRole
- [NextView](NextView/ANALYSIS.md) — NextRole, NextData, NextReport, NextResult


Alle Kandidaten benötigen genaue Versions-/Lizenzprüfung und unabhängige Bewertung. Ursprüngliche Projekt-Roadmaps bleiben für genehmigte Meilensteine maßgeblich; Analysen ergänzen sie ohne stilles Überschreiben.

## Aktualisierung vom 01.12.2026

Die später ausdrücklich autorisierte lokale NextOrg-Verwaltung, der erste NextVoice-Pilot und gemeinsame Moduladressen sind dokumentiert. Anerkennung/Dank, Zielauswahl sowie Antwort/Aufgabe/Projekt bleiben getrennte weitere Phasen. Frühere Entscheidungen bleiben erhalten; unabhängige Abnahme und Produktionsfreigabe stehen aus.

[NextOrg](NextOrg/README.de.md) · [NextVoice](NextVoice/README.de.md) · [NLF-A03: canonical routing and tested local status](NextLife-Framework/MODULE-ROUTING.md)

AI-assisted translation; human language review pending.

## 2026-12-01 — analysis and code evidence

[Stage-by-stage canonical working rule](README.md#stage-by-stage-analysis-and-implementation-evidence-rule-2026-12-01): consult the existing analysis at each stage, record changed decisions and exact source/test evidence, distinguish implementation from independent acceptance/release, and improve analysis/code from the results. [NextRole evidence](NextRole/DELIVERY-EVIDENCE.md). No credentials or identifiable user-role records are included.
