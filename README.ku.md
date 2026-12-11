[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **Qada navendî ya frontend:** dîmenderên NextLife di `platform/src`, şêla hevpar û Theme Studio di `src`, şêwazên bikaranîna dubare di `packages` û frontendên xwecihî yên serbixwe di `native` de ne. Depoyê carek ava bike û biweşîne da ku hemû bikarhêner nû bibin. Binêre [amadekariya weşanê](docs/FRONTEND-RELEASE.md).

# NextDesign — Tema Angular a hevpar a NextLife û şablona navrûyê

[Herikîna kar û algorîtma (Îngilîzî)](docs/WORKFLOW.md)

> **Rewş:** prototîpa Angular a herêmî û pakêta temaya hevpar (`@hcc/nextdesign-theme`). Hîn di `human-centered-computing/nextdesign` an `human-centered-computing/nextlife` de nehatiye yek kirin. Modulên plankirî yên `NextConfig`-a herêmî tenê çarçoveyên belgekirinê ne, ne xizmetên backend ên çalak.

## Armanc

NextDesign bingeheke dîtbarî ya yekgirtî û mirov-navendî û şablona şêla Angular a bikaranîna dubare dide. Bi vî awayî modulên serbixwe yên **NextLife** tema, garantiyên gihîştinbariyê, pêvajoyên klavyeyê û sazkirina pirzimanî/RTL hevpar dikin.

## Taybetmendiyên sereke

- **Pakêta temaya hevpar (`packages/theme/`):** taybetmendiyên CSS ên bingehîn (`--nd-*`), aliasên kevn `--nl-*` ên lihevhatî, çar nîşan (`nextlife`, `anatolia`, `civic`, `cobalt`), sê modên `light`, `dark`, `high-contrast` (WCAG AAA) û du têrbûnên `comfortable`, `compact`.
- **Şêla Angular (`src/app/nextdesign/layout/`):** stûna îkonan a desktopê ya girtinbar, panela mobîl a vekişok, modulên sabîtkirî an bijarte, bara jorîn a sabît bi rêya zindî, paleta fermanên `Ctrl+K` ji bo hemû 46 modulan û panela çalakiyan.
- **Pirzimanî û RTL:** çavkaniyên wergerê yên JSON (`en`, `tr`, `de`, `ar`), vegera îngilîzî û taybetmendiyên mentiqî yên CSS ji bo dizayna erebî ya ji rastê ber çepê (`dir="rtl"`).
- **Şablonên referansê (`src/app/pages/`):** Portal Home (`/home`), Theme Studio (`/nextdesign`), şopînera NextVoice (`/nextvoice`), lîsteya NextOrg (`/nextorg`), rêza 12 role ya NextDeveloper (`/nextdeveloper`) û rêyên amadekirî `/:moduleId`.

## Xebitandina herêmî

```bash
npm install
npm start
```

## Xebitandin bi Docker

```bash
docker compose up -d --build
```

## Test û piştrastkirina avakirinê

```bash
npm test -- --watch=false
npm run build
```

## Lîsans

Bi **GNU AGPL-3.0** lîsanskirî ye. Binêre [LICENSE](LICENSE).

## Entegrasyona NextLife — pîlota herêmî

NextLife modulê li `/nextshield` bi şêla hevpar û navrûya çarzimanî nîşan dide. Gerok tokena NextID RS256 bi temaşevanê `nextshield-api`, `institution_id`-ya sazkirî û rola rast `nextshield.view` bi kar tîne. `NEXTSHIELD_ISSUER`, `NEXTSHIELD_JWKS_URL` û `NEXTSHIELD_INSTITUTION_ID` saz bike. Tenê gazîkirinên pêbawer ên NextAI tokenên xizmetê bi kar tînin. Danişîn ji xwediyê nasnameya piştrastkirî ne, tevî bikaranîna dubare ya kodkirinê, dekodkirin û jêbirinê. Bikarhêner an xizmetek din nikare danişîna kesekî din vegerîne, heta bi qabîliyeta wê. Tu razê xizmetê naçe geroka NextLife. Belavkirina sabîtkirî di [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield) de bibîne. Ev pîloteke ne temam a dîtina nivîsê ye; hilberîn nehatiye erêkirin.

Nirxandina PII-Shield bû bingeh ji bo têxistina TXT/CSV/TSV/MD, veşartina destî ya nivîsa bijartî, ferhenga taybet a tokenan tenê ji bo xwedî û pêvajoya sê gavî. Adaptasyon serbixwe hatin nivîsandin; kod an malzemeyên çavkaniya jorîn nehatin kopîkirin. [Guhertoya referansê](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709). PDF/DOCX/UDF/OCR û NER hîn plankirî ne. Navrû ferhengê naparêze û ji modela derveyî re naşîne.

## Portala belgeyên API û polîtîkaya taybetiyê

Wêneyên sabît ên API û rêberan li `/nextdeveloper/<module-id>` (wek `/nextdeveloper/nextai`) ne; `/nextdeveloper/docs` hemû modulên saziyê rêz dike. NextRoadmap modul û belgeyên wan girê dide. Portal guhertoyên tomarkirî, vegera zimanê eslî, daxistinên herêmî û agahdarî dema peymana API nehatibe weşandin nîşan dide. Mînakan nameşîne û destûra API nade. Veşartina derveyî ya NextAI mecbûrî ye; ya navxweyî ya saziyê tê sazkirin. Kontrolên rawestan, gihîştina derveyî û mezinahiyê ji alîkariya kevn re jî derbas dibin. Binêre [bikaranîna API](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md).

### Pîlota serhêl a NextSupport

`/nextsupport?help=new` alîkariya AI ya li ser belgeyan vedike. `module=<id>` modula ji binpê an rêberê hilbijartî diparêze. Lîste 49 modulên sazkirî digire, bi destûrên ku server kontrol dike. Ajanê NextAI `support-ai` ji parçeyên rêbera sabîtkirî yên bi destûr bersiv dide. Modulên bê rêbera pejirandî kêmbûna delîlê eşkere dikin. Heta bê hilberandina bersivê parçeyên rêberê tên xwendin. Pergala kevn a ticketan ku xwedî rakir êdî di navrûyê de xuya nake.

`NEXTSUPPORT_API_URL` ji bo API-ya Java ya yekane ya NextSupport (`http://hcc-nextsupport-api:8197`) saz bike. Hemû daxwazên `/api/nextsupport/` Java bi kar tînin. Xizmeta Python, girêdayiya database/worker, forma ticket û klientê wê hatin rakirin. Girêdanên kevn alîkariya serhêl bi agahdariya rakirinê vedikin; xwendin û nivîsandina API ya rakirî ji bo kesên bi destûr 410 vedigerîne. Bi Node 26 ava bike. Binêre [xebitandina NextSupport](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md).
