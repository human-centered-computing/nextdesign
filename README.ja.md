[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **中央フロントエンドの作業領域：** NextLife のアプリ画面は `platform/src`、共有シェルと Theme Studio は `src`、再利用スタイルは `packages`、独立したネイティブフロントエンドは `native` にあります。このリポジトリを一度ビルド・公開すると、すべての利用先を更新できます。[リリース構成](docs/FRONTEND-RELEASE.md) を参照してください。

# NextDesign — NextLife 共有 Angular テーマ＆UI テンプレート

[ワークフローとアルゴリズム（英語）](docs/WORKFLOW.md)

> **状態：** ローカル Angular 試作と共有テーマパッケージ（`@hcc/nextdesign-theme`）。`human-centered-computing/nextdesign` および `human-centered-computing/nextlife` には未マージです。ローカルの `NextConfig` にある予定モジュールは文書の骨組みであり、運用中のバックエンドではありません。

## 目的

NextDesign は統一された人間中心のデザイン基盤と再利用可能な Angular アプリケーションシェルを提供します。**NextLife** の独立モジュールは同じテーマ、アクセシビリティ要件、キーボード操作、多言語／RTL レイアウトを共有します。

## 主な機能

- **共有テーマ（`packages/theme/`）：** 標準 CSS カスタムプロパティ `--nd-*` と後方互換の `--nl-*`。組織ブランド 4 種（`nextlife`、`anatolia`、`civic`、`cobalt`）、配色・コントラスト 3 種（`light`、`dark`、`high-contrast`、WCAG AAA）、密度 2 種（`comfortable`、`compact`）。
- **Angular シェル（`src/app/nextdesign/layout/`）：** 格納式デスクトップアイコンバー、モバイル用ドロワー、固定・お気に入りモジュール、動的パンくず付きの半透明固定ヘッダー、46 モジュール対応の `Ctrl+K` コマンドパレット、アクティビティドロワー。
- **多言語と RTL：** 外部 JSON 翻訳リソース（`en`、`tr`、`de`、`ar`）、英語へのフォールバック、アラビア語の右から左（`dir="rtl"`）を自動反映する CSS 論理プロパティ。
- **参照テンプレート（`src/app/pages/`）：** ポータルホーム（`/home`）、Theme Studio（`/nextdesign`）、NextVoice フィードバック（`/nextvoice`）、NextOrg 組織一覧（`/nextorg`）、NextDeveloper 12 ロールの流れ（`/nextdeveloper`）、標準モジュールルート `/:moduleId`。

## ローカルで実行

```bash
npm install
npm start
```

## Docker で実行

```bash
docker compose up -d --build
```

## テストとビルドの確認

```bash
npm test -- --watch=false
npm run build
```

## ライセンス

**GNU AGPL-3.0** を適用します。[LICENSE](LICENSE) を参照してください。

## NextLife 統合：ローカル試行

NextLife は共有シェルと 4 言語 UI によって `/nextshield` にこのモジュールを公開します。ブラウザー API リクエストは NextID の RS256 トークン（オーディエンス `nextshield-api`、設定済みの `institution_id`、厳密なロール `nextshield.view`）を使います。`NEXTSHIELD_ISSUER`、`NEXTSHIELD_JWKS_URL`、`NEXTSHIELD_INSTITUTION_ID` を設定します。サービストークンは信頼済みの NextAI 呼び出し専用です。エンコード再利用、デコード、削除を含むセッションは認証済み所有者に結び付き、別のユーザーやサービスは能力トークンがあっても他人のセッションを復元できません。サービスの秘密はブラウザーへ送られません。固定された配備設定は [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield) を参照してください。未完成のテキスト検出試行であり、本番承認を意味しません。

PII-Shield の操作検討から、TXT/CSV/TSV/MD 取り込み、選択テキストの手動マスキング、所有者専用のプライベートトークン辞書、3 段階手順を作りました。独立実装であり、アップストリームのコードや素材を複製していません。[参照改訂](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709)。PDF/DOCX/UDF/OCR と NER は予定段階です。辞書を外部モデルに送信せず、UI に永続化しません。

## API 文書ポータルとプライバシーポリシー

API とガイドのスナップショットは `/nextdeveloper/<module-id>`（例：`/nextdeveloper/nextai`）、全モジュール一覧は `/nextdeveloper/docs` にあります。NextRoadmap は各モジュールの文書にリンクします。ポータルはコミットされた改訂、原文へのフォールバック、ローカルダウンロード、API 契約未公開の明示を提供します。サンプルを実行したり権限を付与したりしません。NextAI の外部向けマスキングは必須、組織内向けは管理設定です。停止、外部アクセス、サイズの制御は従来の支援にも適用します。[API の使用](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md) を参照してください。

### NextSupport オンライン試行

`/nextsupport?help=new` で文書に基づく AI 支援を開きます。共有フッターやガイドから `module=<id>` でモジュールを引き継ぎます。設定済みの 49 モジュールをサーバー側の権限で絞り込みます。NextAI の既存 `support-ai` エージェントは承認済みの固定版ガイド抜粋を使って回答し、承認済みガイドがなければ根拠不足と伝えます。生成が使えなくてもガイド抜粋は読めます。所有者が廃止を承認したチケットシステムは UI に表示しません。

`NEXTSUPPORT_API_URL` を唯一の Java NextSupport API（`http://hcc-nextsupport-api:8197`）に設定します。`/api/nextsupport/` はすべて Java を利用します。Python サービス、データベース／ワーカー依存、チケットフォームとその API クライアントは廃止済みです。旧リンクは廃止通知付きオンラインヘルプを開き、廃止 API への承認済み読み取り・書き込みは HTTP 410 を返します。Node 26 でビルドします。[NextSupport の運用](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md) を参照してください。
