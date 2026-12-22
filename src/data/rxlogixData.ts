import heroUnifiedImg from '../assets/images/rxlogix_hero_unified_platform_1797940805489.jpg';
import heroAiImg from '../assets/images/rxlogix_hero_pvone_ai_1797940805080.jpg';
import heroGlobalImg from '../assets/images/rxlogix_hero_global_regulatory_1797940805417.jpg';
import heroVelocityImg from '../assets/images/rxlogix_hero_safety_velocity_1797940805348.jpg';
import platformDatahubImg from '../assets/images/rxlogix_platform_datahub_1797940805750.jpg';
import videoBriefingImg from '../assets/images/rxlogix_video_walkthrough_1797940806939.jpg';

export type Language = 'en' | 'ja';

export type ModuleCategory = 'all' | 'core' | 'data' | 'operations' | 'regulatory';

export interface LocalizedText {
  en: string;
  ja: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: LocalizedText;
  kicker: LocalizedText;
  headline: LocalizedText;
  subtitle: LocalizedText;
  primaryCta: LocalizedText;
  primaryAction: 'demo' | 'pvone' | 'modules' | 'value';
  secondaryCta: LocalizedText;
  recordingId: string;
  metricLabel: LocalizedText;
  metricValue: string;
}

export interface SafetyModule {
  id: string;
  code: string;
  name: string;
  category: Exclude<ModuleCategory, 'all'>;
  categoryLabel: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  outcome: LocalizedText;
  regions: string;
  domainIds: string[];
  recordingId: string;
  capabilities: { en: string[]; ja: string[] };
}

export interface SafetyDomain {
  id: string;
  number: string;
  name: LocalizedText;
  shortDesc: LocalizedText;
  beforeAfter: LocalizedText;
  impactStat: string;
  moduleIds: string[];
}

export interface SolutionProfile {
  id: string;
  name: LocalizedText;
  summary: LocalizedText;
  timeline: LocalizedText;
  recommendedModules: string[];
  keyResult: LocalizedText;
}

export interface RecordingItem {
  id: string;
  title: LocalizedText;
  moduleLabel: string;
  durationSec: number;
  durationText: string;
  thumbnail: string;
  sceneTheme: 'platform' | 'intake' | 'reports' | 'signal' | 'datahub' | 'ai';
  summary: LocalizedText;
  chapters: {
    startSec: number;
    label: LocalizedText;
    caption: LocalizedText;
    highlightMetric: string;
    highlightLabel: LocalizedText;
  }[];
}

export interface PlatformLayer {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: { en: string[]; ja: string[] };
  outcome: LocalizedText;
}

export const IMAGES = {
  heroUnified: heroUnifiedImg,
  heroAi: heroAiImg,
  heroGlobal: heroGlobalImg,
  heroVelocity: heroVelocityImg,
  platformDatahub: platformDatahubImg,
  videoBriefing: videoBriefingImg,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'unified',
    image: IMAGES.heroUnified,
    alt: {
      en: 'Modern glass pharmaceutical headquarters illuminated at twilight',
      ja: '夕暮れに照らされた近代的なガラス張りの製薬企業本社',
    },
    kicker: {
      en: 'RxLogix Unified Safety Platform',
      ja: 'RxLogix 統合安全性プラットフォーム',
    },
    headline: {
      en: 'One unified platform for global drug safety.',
      ja: 'グローバル医薬品安全性を、ひとつの統合基盤で。',
    },
    subtitle: {
      en: 'Connect intake, regulatory reporting, signal management, and PV DataHub in a single GxP-validated workflow built for FDA, EMA, and PMDA teams.',
      ja: '症例受付、規制報告、シグナル管理、PV DataHubをFDA・EMA・PMDA対応の単一GxPバリデーション環境で接続します。',
    },
    primaryCta: {
      en: 'Request a Demo',
      ja: 'デモを依頼する',
    },
    primaryAction: 'demo',
    secondaryCta: {
      en: 'Play 90s overview',
      ja: '90秒概要を再生',
    },
    recordingId: 'overview',
    metricLabel: {
      en: 'Case processing time',
      ja: '症例処理時間',
    },
    metricValue: '-40%',
  },
  {
    id: 'pvone-ai',
    image: IMAGES.heroAi,
    alt: {
      en: 'Precision optical glass prisms illuminated by cobalt and cyan light beams',
      ja: 'コバルトブルーとシアンの光が収束する精密光学ガラスプリズム',
    },
    kicker: {
      en: 'PVOne.AI Intelligence Layer',
      ja: 'PVOne.AI インテリジェンス層',
    },
    headline: {
      en: 'Audit-ready AI built directly into safety review.',
      ja: '監査対応のAIを、安全性レビュー業務に直結。',
    },
    subtitle: {
      en: 'Extract adverse events, draft clinical narratives, and prioritize true safety signals with full human-in-the-loop traceability.',
      ja: '有害事象の自動抽出、症例ナラティブ草案作成、シグナル優先順位付けを完全なトレーサビリティと人間確認のもとで実現します。',
    },
    primaryCta: {
      en: 'Explore PVOne.AI',
      ja: 'PVOne.AIを見る',
    },
    primaryAction: 'pvone',
    secondaryCta: {
      en: 'Watch AI narrative demo',
      ja: 'AIナラティブ動画を再生',
    },
    recordingId: 'pvone-ai',
    metricLabel: {
      en: 'Signal review capacity',
      ja: 'シグナル審査処理能力',
    },
    metricValue: '3x',
  },
  {
    id: 'modules',
    image: IMAGES.heroGlobal,
    alt: {
      en: 'International clinical safety scientists collaborating in a sunlit office',
      ja: '自然光の入るオフィスで協議する国際臨床安全性スペシャリスト',
    },
    kicker: {
      en: '14 Connected Safety Modules',
      ja: '14の連携安全性モジュール',
    },
    headline: {
      en: 'Replace fragmented tools with one data core.',
      ja: '分断されたツールを、単一データコアへ統合。',
    },
    subtitle: {
      en: 'Start with PV Intake, PV Reports, or PV Signal on top of PV DataHub—then activate specialized modules as your global portfolio expands.',
      ja: 'PV DataHub上でPV Intake、PV Reports、PV Signalから開始し、ポートフォリオ拡大に応じて専門モジュールを段階導入できます。',
    },
    primaryCta: {
      en: 'Browse 14 Modules',
      ja: '14モジュールを見る',
    },
    primaryAction: 'modules',
    secondaryCta: {
      en: 'Watch reporting walkthrough',
      ja: '規制報告デモを再生',
    },
    recordingId: 'pv-reports',
    metricLabel: {
      en: 'Regulatory domains',
      ja: '規制安全性ドメイン',
    },
    metricValue: '8',
  },
  {
    id: 'velocity',
    image: IMAGES.heroVelocity,
    alt: {
      en: 'Pristine pharmaceutical research laboratory with stainless steel instruments',
      ja: 'ステンレス機器が並ぶ清潔な近代的医薬品研究ラボ',
    },
    kicker: {
      en: 'Measurable Business Impact',
      ja: '測定可能なビジネス成果',
    },
    headline: {
      en: 'Faster compliance across every region and team.',
      ja: 'あらゆる地域とチームで、より迅速な規制対応を。',
    },
    subtitle: {
      en: 'Lower total cost of ownership while sustaining inspection readiness across US, Europe, Japan, and partner CRO ecosystems.',
      ja: '米国・欧州・日本およびCROパートナー全体で査察対応力を維持しながら、総保有コストを削減します。',
    },
    primaryCta: {
      en: 'Estimate Your Value',
      ja: '導入効果を試算',
    },
    primaryAction: 'value',
    secondaryCta: {
      en: 'Play DataHub tour',
      ja: 'DataHubツアーを再生',
    },
    recordingId: 'pv-datahub',
    metricLabel: {
      en: 'On-time submission rate',
      ja: '期限内提出率',
    },
    metricValue: '99.4%',
  },
];

export const PROOF_METRICS = [
  {
    value: '40%',
    label: { en: 'Faster case cycle time', ja: '症例処理サイクル短縮' },
    detail: { en: 'Intake to regulatory submission', ja: '受付から規制当局提出まで' },
  },
  {
    value: '14',
    label: { en: 'Connected safety modules', ja: '連携安全性モジュール' },
    detail: { en: '3 core products, DataHub & extensions', ja: '3主要製品・DataHub・拡張群' },
  },
  {
    value: '8',
    label: { en: 'Global safety domains', ja: '安全性ドメイン網羅' },
    detail: { en: 'FDA, EMA, PMDA & MHRA ready', ja: 'FDA・EMA・PMDA・MHRA対応' },
  },
  {
    value: '3x',
    label: { en: 'Signal review throughput', ja: 'シグナル評価処理能力' },
    detail: { en: 'AI-ranked with human sign-off', ja: 'AI優先順位付け・専門家承認' },
  },
];

export const PLATFORM_LAYERS: PlatformLayer[] = [
  {
    id: 'sources',
    number: '01',
    title: { en: 'Global Intake & Source Channels', ja: 'グローバル症例・データ収集層' },
    subtitle: {
      en: 'Capture structured and unstructured safety events once, cleanly.',
      ja: '構造化・非構造化の安全性情報を入口で一元取得します。',
    },
    items: {
      en: ['E2B R2/R3 XML Gateways', 'Clinical EDC & CTMS Feeds', 'Medical Email, PDF & Forms', 'Published Literature & Partner Data'],
      ja: ['E2B R2/R3 XMLゲートウェイ', '臨床EDC・CTMSデータ連携', '医療メール・PDF・Webフォーム', '医学文献・提携先データ'],
    },
    outcome: {
      en: 'Eliminates manual re-keying and duplicate case entry.',
      ja: '手作業での再入力と重複登録を排除します。',
    },
  },
  {
    id: 'core',
    number: '02',
    title: { en: 'PV DataHub & PVOne.AI Core', ja: 'PV DataHub・PVOne.AI 統合基盤' },
    subtitle: {
      en: 'One harmonized safety data foundation with governed AI.',
      ja: '統制されたAIを備えた単一の安全性データ基盤。',
    },
    items: {
      en: ['Unified Canonical Safety Model', 'MedDRA & WHODrug Auto-Coding', 'Traceable AI Extraction & Drafting', 'Immutable GxP Audit Trail'],
      ja: ['統合標準安全性データモデル', 'MedDRA・WHODrug自動コーディング', '追跡可能なAI抽出・草案作成', '改ざん防止GxP監査証跡'],
    },
    outcome: {
      en: 'Every team works from the same validated version of truth.',
      ja: '全チームが常に単一の検証済みデータを参照できます。',
    },
  },
  {
    id: 'delivery',
    number: '03',
    title: { en: 'Core Products & Regulatory Outcomes', ja: '主要製品・規制当局出力層' },
    subtitle: {
      en: 'Turn unified data into timely submissions and proactive risk decisions.',
      ja: '統合データを迅速な当局提出と先制的なリスク判断へ変換。',
    },
    items: {
      en: ['PV Intake, PV Reports & PV Signal', 'Automated Aggregate Reports (PSUR/DSUR)', 'Global Health Authority Dispatch', 'Executive Governance & Inspection Pack'],
      ja: ['PV Intake・Reports・Signal', '定期安全性報告の自動生成 (PSUR/DSUR)', '各国規制当局への自動送信', '経営ガバナンス・査察対応パック'],
    },
    outcome: {
      en: 'Consistent compliance across US, Europe, and Japan.',
      ja: '米国・欧州・日本にわたる一貫したコンプライアンスを実現。',
    },
  },
];

export const SAFETY_MODULES: SafetyModule[] = [
  {
    id: 'pv-intake',
    code: '01',
    name: 'PV Intake',
    category: 'core',
    categoryLabel: { en: 'Core Product', ja: '主要製品' },
    tagline: {
      en: 'Automated multichannel case capture and triage',
      ja: 'マルチチャネル症例受付・自動トリアージ',
    },
    summary: {
      en: 'Ingest email, PDF, literature, and portal adverse events into structured ICSR records with automated duplicate checks and seriousness scoring.',
      ja: 'メール・PDF・文献・ポータルの有害事象を自動重複チェックおよび重篤度評価付きで構造化ICSRデータへ変換します。',
    },
    outcome: { en: 'Up to 52% less manual triage effort', ja: '手動トリアージ工数を最大52%削減' },
    regions: 'Global · US · EU · JP',
    domainIds: ['case-intake', 'literature'],
    recordingId: 'pv-intake',
    capabilities: {
      en: ['Optical & NLP extraction from 15+ source formats', 'Automated duplicate detection & merge review', 'Instant seriousness & expectedness triage', 'Direct handoff to Argus or core safety database'],
      ja: ['15種以上の入力形式からのOCR/NLP自動抽出', '重複症例の自動検知・統合レビュー', '重篤性・既知未知の即時トリアージ', 'Argusおよび基幹DBへの直接連携'],
    },
  },
  {
    id: 'pv-reports',
    code: '02',
    name: 'PV Reports',
    category: 'core',
    categoryLabel: { en: 'Core Product', ja: '主要製品' },
    tagline: {
      en: 'Global regulatory reporting and aggregate schedules',
      ja: 'グローバル規制報告・定期報告スケジュール管理',
    },
    summary: {
      en: 'Automate DSUR, PBRER/PSUR, PADER, and custom safety tabulations with controlled calendars, authoring templates, and full version lineage.',
      ja: 'DSUR・PBRER/PSUR・PADERおよび各種集計表を、厳格なスケジュール管理と完全な版管理で自動化します。',
    },
    outcome: { en: '99.4% on-time regulatory submission rate', ja: '期限内規制当局提出率 99.4%' },
    regions: 'Global · US · EU · JP',
    domainIds: ['regulatory-reporting', 'aggregate-reporting'],
    recordingId: 'pv-reports',
    capabilities: {
      en: ['Reusable FDA, EMA & PMDA report templates', 'Automated data lock & delta comparison', 'Cross-functional review and approval routing', 'Zero-copy lineage back to source cases'],
      ja: ['FDA・EMA・PMDA対応の再利用テンプレート', 'データロック自動化と差分比較', '部門横断レビュー・承認ワークフロー', '元症例への完全データリネージュ'],
    },
  },
  {
    id: 'pv-signal',
    code: '03',
    name: 'PV Signal',
    category: 'core',
    categoryLabel: { en: 'Core Product', ja: '主要製品' },
    tagline: {
      en: 'End-to-end signal detection and risk review',
      ja: 'エンドツーエンドのシグナル検出・リスク評価',
    },
    summary: {
      en: 'Combine disproportionality analytics, medical review workflows, and benefit-risk tracking so safety teams act on real signals earlier.',
      ja: '不均衡分析、医学的レビュー、ベネフィット・リスク追跡を統合し、真の安全性シグナルへ早期に対応します。',
    },
    outcome: { en: '3x faster signal prioritization cycle', ja: 'シグナル優先順位付けサイクルを3倍高速化' },
    regions: 'Global · US · EU · JP',
    domainIds: ['signal-risk', 'analytics'],
    recordingId: 'pv-signal',
    capabilities: {
      en: ['Automated EVDAS, FAERS & internal data mining', 'Structured medical evaluation & topic tracking', 'Configurable alert rules and escalation SLA', 'Integrated RMP action linkage'],
      ja: ['EVDAS・FAERS・自社データの自動マイニング', '体系的な医学的評価・トピック追跡', '柔軟なアラートルールとSLAエスカレーション', 'RMP対策との統合連携'],
    },
  },
  {
    id: 'pv-datahub',
    code: '04',
    name: 'PV DataHub',
    category: 'data',
    categoryLabel: { en: 'Data Foundation', ja: 'データ基盤' },
    tagline: {
      en: 'Unified pharmacovigilance data lake and foundation',
      ja: '統合ファーマコビジランス・データレイク基盤',
    },
    summary: {
      en: 'Harmonize clinical, spontaneous, partner, and reference datasets into a single validated safety data model powering every module and BI tool.',
      ja: '治験・自発報告・提携先・参照データを単一の検証済み安全性モデルに統合し、全モジュールと分析基盤へ供給します。',
    },
    outcome: { en: 'Eliminates 80% of ad-hoc reconciliation scripts', ja: '個別突合スクリプト作成工数を80%削減' },
    regions: 'Global · US · EU · JP',
    domainIds: ['data-exchange', 'analytics'],
    recordingId: 'pv-datahub',
    capabilities: {
      en: ['Pre-built connectors for major safety databases', 'Versioned MedDRA & WHODrug history', 'API-first access for enterprise lakehouses', 'Automated ingestion validation & lineage'],
      ja: ['主要安全性DB向け標準コネクタ群', 'MedDRA・WHODrug履歴の完全版管理', '企業データ基盤向けAPI連携', '自動取込検証とデータリネージュ'],
    },
  },
  {
    id: 'pv-literature',
    code: '05',
    name: 'PV Literature',
    category: 'operations',
    categoryLabel: { en: 'Operations', ja: '運用業務' },
    tagline: {
      en: 'Automated literature surveillance and screening',
      ja: '医学文献の自動監視・スクリーニング',
    },
    summary: {
      en: 'Schedule Embase, PubMed, and local journal searches with AI-assisted relevance ranking and direct ICSR creation.',
      ja: 'Embase・PubMed・国内誌検索を自動実行し、AIによる関連度評価とICSR起票までを一貫支援します。',
    },
    outcome: { en: 'Cuts abstract screening time by 60%', ja: '抄録スクリーニング時間を60%短縮' },
    regions: 'Global · EU · JP',
    domainIds: ['literature', 'case-intake'],
    recordingId: 'pv-intake',
    capabilities: {
      en: ['Automated global & local journal queries', 'Relevance scoring with reason highlights', 'One-click case creation and audit archival'],
      ja: ['グローバル・国内誌の自動検索スケジュール', '根拠ハイライト付きの関連度スコアリング', 'ワンクリック症例起票と監査保管'],
    },
  },
  {
    id: 'pv-quality',
    code: '06',
    name: 'PV Quality',
    category: 'regulatory',
    categoryLabel: { en: 'Regulatory', ja: '規制対応' },
    tagline: {
      en: 'Audit-ready QC workflows and compliance scoring',
      ja: '査察対応QCワークフロー・品質管理',
    },
    summary: {
      en: 'Run targeted risk-based quality sampling, CAPA tracking, and inspection readiness checklists directly inside active workflows.',
      ja: 'リスクベースの品質サンプリング、CAPA追跡、査察準備チェックリストを実務フロー内で統合管理します。',
    },
    outcome: { en: 'Continuous inspection readiness', ja: '常時査察対応状態を維持' },
    regions: 'Global · US · EU',
    domainIds: ['quality-audit'],
    recordingId: 'pv-reports',
    capabilities: {
      en: ['Automated error-rate sampling thresholds', 'Root cause tagging and CAPA closure logs', 'Exportable inspection evidence binders'],
      ja: ['エラー率に応じた自動サンプリング閾値', '根本原因分類とCAPA完了記録', '出力可能な査察提出用エビデンス'],
    },
  },
  {
    id: 'pv-publisher',
    code: '07',
    name: 'PV Publisher',
    category: 'regulatory',
    categoryLabel: { en: 'Regulatory', ja: '規制対応' },
    tagline: {
      en: 'Automated dossier and regulatory submission assembly',
      ja: '規制提出用ドシエ・添付資料の自動編成',
    },
    summary: {
      en: 'Compile multi-volume safety appendices, hyperlinks, and bookmarks into regulator-ready PDF packages in minutes.',
      ja: '大容量の安全性付録、ハイパーリンク、しおりを数分で当局提出可能なPDFパッケージへ自動編成します。',
    },
    outcome: { en: 'Days of manual compilation reduced to hours', ja: '数日間の手作業編成を数時間に短縮' },
    regions: 'Global · US · EU · JP',
    domainIds: ['regulatory-reporting', 'aggregate-reporting'],
    recordingId: 'pv-reports',
    capabilities: {
      en: ['Automated bookmarking & table of contents', 'Submission validation rules for eCTD', 'Consistent cross-document formatting'],
      ja: ['目次・しおりの自動生成', 'eCTD準拠の提出バリデーションルール', '文書間フォーマットの一貫性保証'],
    },
  },
  {
    id: 'pv-insights',
    code: '08',
    name: 'PV Insights',
    category: 'data',
    categoryLabel: { en: 'Data & Analytics', ja: 'データ・分析' },
    tagline: {
      en: 'Executive dashboards and operational KPIs',
      ja: '経営層向けダッシュボード・運用KPI分析',
    },
    summary: {
      en: 'Track case volume trends, SLA attainment, vendor performance, and product risk posture in real time without spreadsheet exports.',
      ja: '症例件数推移、SLA達成率、委託先パフォーマンス、製品リスク状況をExcel出力不要でリアルタイム把握できます。',
    },
    outcome: { en: 'Live visibility for QPPVs & safety heads', ja: 'QPPV・安全性責任者へリアルタイム可視性を提供' },
    regions: 'Global · US · EU · JP',
    domainIds: ['analytics', 'quality-audit'],
    recordingId: 'pv-datahub',
    capabilities: {
      en: ['Role-based KPI decks for executives & ops', 'Drill-down from trend line to case ID', 'Automated scheduled board briefings'],
      ja: ['経営・運用別のロールベースKPI', 'トレンドから個別症例IDへのドリルダウン', '定例ボード報告資料の自動配信'],
    },
  },
  {
    id: 'pv-reconciliation',
    code: '09',
    name: 'PV Reconciliation',
    category: 'operations',
    categoryLabel: { en: 'Operations', ja: '運用業務' },
    tagline: {
      en: 'Partner and clinical safety database reconciliation',
      ja: '提携先・治験安全性データの自動突合',
    },
    summary: {
      en: 'Match clinical SAE records and licensing partner exchanges automatically, isolating discrepancies with clear resolution trails.',
      ja: '治験SAE記録および提携先データを自動突合し、差異箇所と解決履歴を明確に抽出します。',
    },
    outcome: { en: 'Up to 70% faster reconciliation cycles', ja: '突合確認サイクルを最大70%短縮' },
    regions: 'Global · US · EU',
    domainIds: ['data-exchange', 'quality-audit'],
    recordingId: 'pv-datahub',
    capabilities: {
      en: ['Configurable fuzzy matching across key fields', 'Exception assignment & partner acknowledgement', 'Audit-ready discrepancy closure summaries'],
      ja: ['主要項目の柔軟なあいまい一致設定', '差異の担当者割当と提携先確認記録', '監査対応の差異解消サマリー'],
    },
  },
  {
    id: 'pv-exchange',
    code: '10',
    name: 'PV Exchange',
    category: 'regulatory',
    categoryLabel: { en: 'Regulatory', ja: '規制対応' },
    tagline: {
      en: 'Gateway routing for E2B R2/R3 and partner exchanges',
      ja: 'E2B R2/R3・提携先データ交換ゲートウェイ',
    },
    summary: {
      en: 'Transmit expedited safety reports securely to FDA, EMA, PMDA, and commercial partners with automated ACK tracking.',
      ja: 'FDA・EMA・PMDAおよび提携企業へ迅速報告を安全に送信し、ACK受領確認を自動追跡します。',
    },
    outcome: { en: 'End-to-end encrypted delivery assurance', ja: 'エンドツーエンド暗号化による確実な送達' },
    regions: 'Global · US · EU · JP',
    domainIds: ['regulatory-reporting', 'data-exchange'],
    recordingId: 'pv-reports',
    capabilities: {
      en: ['AS2 / E2B R3 regional profile compliance', 'Automatic retry and failure escalation', 'Complete transmission ledger with timestamps'],
      ja: ['AS2 / E2B R3各国プロファイル準拠', '自動リトライおよび障害エスカレーション', 'タイムスタンプ付き完全送信台帳'],
    },
  },
  {
    id: 'pv-risk',
    code: '11',
    name: 'PV Risk',
    category: 'regulatory',
    categoryLabel: { en: 'Regulatory', ja: '規制対応' },
    tagline: {
      en: 'RMP tracking, REMS, and minimization measures',
      ja: 'RMP・REMS・リスク最小化策の統合追跡',
    },
    summary: {
      en: 'Govern additional risk minimization measures (aRMM), educational materials, and commitment milestones across every launch market.',
      ja: '追加のリスク最小化策（aRMM）、資材配布状況、承認条件マイルストーンを各国市場横断で統制管理します。',
    },
    outcome: { en: 'Zero missed regulatory commitments', ja: '規制コミットメントの期限漏れゼロへ' },
    regions: 'Global · US · EU · JP',
    domainIds: ['signal-risk', 'quality-audit'],
    recordingId: 'pv-signal',
    capabilities: {
      en: ['Centralized commitment & milestone calendar', 'Effectiveness measurement tracking', 'Country affiliate acknowledgement portals'],
      ja: ['コミットメント・マイルストーン一元カレンダー', '有効性評価指標の進捗追跡', '各国現地法人向け確認ポータル'],
    },
  },
  {
    id: 'pv-narratives',
    code: '12',
    name: 'PV Narratives',
    category: 'data',
    categoryLabel: { en: 'AI Module', ja: 'AIモジュール' },
    tagline: {
      en: 'AI-assisted clinical case narrative authoring',
      ja: 'AI支援による症例ナラティブ自動草案作成',
    },
    summary: {
      en: 'Generate structured, source-cited clinical narratives in English and Japanese directly from coded case fields—ready for medical review.',
      ja: 'コード化済み症例データから根拠リンク付きの日英症例ナラティブ草案を自動生成し、医学的レビューを迅速化します。',
    },
    outcome: { en: 'Drafting time cut from 22 min to 4 min', ja: '草案作成時間を22分から4分へ短縮' },
    regions: 'Global · US · EU · JP',
    domainIds: ['aggregate-reporting', 'case-intake'],
    recordingId: 'pvone-ai',
    capabilities: {
      en: ['Citation mapping to every source data field', 'Customizable company medical writing style', 'Bilingual EN/JA narrative consistency checks'],
      ja: ['全元データ項目への引用マッピング', '自社メディカルライティング様式への適合', '日英ナラティブの整合性チェック'],
    },
  },
  {
    id: 'pv-coding',
    code: '13',
    name: 'PV Coding',
    category: 'operations',
    categoryLabel: { en: 'Operations', ja: '運用業務' },
    tagline: {
      en: 'Intelligent MedDRA and WHODrug auto-coding',
      ja: 'MedDRA・WHODrug 高精度自動コーディング',
    },
    summary: {
      en: 'Standardize verbatim adverse event and suspect drug terms using confidence-scored suggestions aligned to your synonym lists.',
      ja: '自社シノニム辞書と信頼度スコアに基づき、有害事象および被疑薬の原文表現を正確に標準コード化します。',
    },
    outcome: { en: 'Higher coding consistency across global sites', ja: 'グローバル拠点間のコーディング一貫性を向上' },
    regions: 'Global · US · EU · JP',
    domainIds: ['case-intake', 'data-exchange'],
    recordingId: 'pvone-ai',
    capabilities: {
      en: ['Confidence-banded auto-accept thresholds', 'Built-in MedDRA version upgrade assistant', 'Full justification history for QC audits'],
      ja: ['信頼度帯別の自動承認閾値設定', 'MedDRAバージョンアップ支援機能', 'QC監査向けの完全判断履歴'],
    },
  },
  {
    id: 'pv-archive',
    code: '14',
    name: 'PV Archive',
    category: 'operations',
    categoryLabel: { en: 'Operations', ja: '運用業務' },
    tagline: {
      en: 'Immutable long-term retention and readiness',
      ja: '改ざん防止の長期保管・査察即時参照',
    },
    summary: {
      en: 'Retain legacy cases, retired databases, and submission packages in searchable WORM storage for rapid regulatory inspection retrieval.',
      ja: '過去症例、旧データベース、提出パッケージを検索可能なWORMストレージに長期保管し、査察時に即時提示できます。',
    },
    outcome: { en: 'Retires costly legacy database licenses', ja: '高コストなレガシーDBライセンスを削減' },
    regions: 'Global · US · EU',
    domainIds: ['quality-audit', 'data-exchange'],
    recordingId: 'overview',
    capabilities: {
      en: ['21 CFR Part 11 immutable retention rules', 'Fast cross-archive full-text search', 'Decommissioning migration templates'],
      ja: ['21 CFR Part 11準拠の改ざん防止保管', 'アーカイブ横断の高速全文検索', '旧システム廃止移行テンプレート'],
    },
  },
];

export const SAFETY_DOMAINS: SafetyDomain[] = [
  {
    id: 'case-intake',
    number: '01',
    name: { en: 'Case Intake & Triage', ja: '症例受付・トリアージ' },
    shortDesc: {
      en: 'Capture, classify, and code adverse events across every source channel.',
      ja: 'あらゆる入力チャネルから有害事象を取得・分類・コード化。',
    },
    beforeAfter: { en: 'Manual inbox sorting → Automated structured triage', ja: '手動仕分け → 自動構造化トリアージ' },
    impactStat: '-52%',
    moduleIds: ['pv-intake', 'pv-coding', 'pv-narratives', 'pv-literature'],
  },
  {
    id: 'regulatory-reporting',
    number: '02',
    name: { en: 'Regulatory Reporting', ja: '規制当局報告' },
    shortDesc: {
      en: 'Deliver expedited E2B and dossier submissions to global authorities on time.',
      ja: '各国規制当局への迅速報告および提出ドシエを期限内に確実送達。',
    },
    beforeAfter: { en: 'Spreadsheet calendars → Automated dispatch ledger', ja: '表計算管理 → 自動送達台帳' },
    impactStat: '99.4%',
    moduleIds: ['pv-reports', 'pv-exchange', 'pv-publisher'],
  },
  {
    id: 'signal-risk',
    number: '03',
    name: { en: 'Signal & Risk Management', ja: 'シグナル・リスク管理' },
    shortDesc: {
      en: 'Detect, evaluate, and track product safety risks with complete medical rigor.',
      ja: '製品安全性リスクの検出・医学的評価・対策追跡を厳密に実行。',
    },
    beforeAfter: { en: 'Static quarterly exports → Continuous signal review', ja: '四半期静的出力 → 継続的シグナル審査' },
    impactStat: '3x',
    moduleIds: ['pv-signal', 'pv-risk'],
  },
  {
    id: 'literature',
    number: '04',
    name: { en: 'Literature Surveillance', ja: '医学文献監視' },
    shortDesc: {
      en: 'Screen global and regional journals continuously with ranked relevance cues.',
      ja: '国内外の医学文献を関連度スコア付きで継続的にスクリーニング。',
    },
    beforeAfter: { en: 'Manual PDF scans → Ranked abstract queues', ja: '手動PDF確認 → 優先順位付き抄録キュー' },
    impactStat: '-60%',
    moduleIds: ['pv-literature', 'pv-intake'],
  },
  {
    id: 'aggregate-reporting',
    number: '05',
    name: { en: 'Aggregate Reporting', ja: '定期安全性報告' },
    shortDesc: {
      en: 'Author PSUR, DSUR, and PADER packages with zero-copy data lineage.',
      ja: 'PSUR・DSUR・PADERを元データ直結のリネージュ付きで作成。',
    },
    beforeAfter: { en: 'Manual copy-paste → Validated template authoring', ja: '手動転記 → 検証済みテンプレート生成' },
    impactStat: '-45%',
    moduleIds: ['pv-reports', 'pv-narratives', 'pv-publisher'],
  },
  {
    id: 'quality-audit',
    number: '06',
    name: { en: 'Quality & Inspection', ja: '品質管理・査察対応' },
    shortDesc: {
      en: 'Maintain continuous GxP audit readiness with sampling, CAPA, and archives.',
      ja: 'サンプリング・CAPA・長期保管で常時GxP査察対応力を維持。',
    },
    beforeAfter: { en: 'Pre-audit fire drills → Continuous QC evidence', ja: '査察前の一斉対応 → 継続的品質エビデンス' },
    impactStat: '100%',
    moduleIds: ['pv-quality', 'pv-archive', 'pv-reconciliation', 'pv-risk'],
  },
  {
    id: 'data-exchange',
    number: '07',
    name: { en: 'Safety Data & Exchange', ja: '安全性データ・連携' },
    shortDesc: {
      en: 'Unify internal, clinical, and partner datasets into a governed safety core.',
      ja: '社内・治験・提携先データを統制された安全性基盤へ統合。',
    },
    beforeAfter: { en: 'Siloed safety exports → Harmonized PV DataHub', ja: '分断された出力 → 統合PV DataHub' },
    impactStat: '-80%',
    moduleIds: ['pv-datahub', 'pv-exchange', 'pv-reconciliation', 'pv-archive'],
  },
  {
    id: 'analytics',
    number: '08',
    name: { en: 'Executive Analytics', ja: '経営分析・ガバナンス' },
    shortDesc: {
      en: 'Give safety leaders clear SLA, workload, and portfolio risk visibility.',
      ja: '安全性責任者にSLA・負荷・ポートフォリオリスクの可視性を提供。',
    },
    beforeAfter: { en: 'Lagging slide decks → Live operational KPIs', ja: '遅滞した報告資料 → リアルタイム運用KPI' },
    impactStat: 'Live',
    moduleIds: ['pv-insights', 'pv-datahub', 'pv-signal'],
  },
];

export const SOLUTION_PROFILES: SolutionProfile[] = [
  {
    id: 'biotech',
    name: { en: 'Emerging Biotech', ja: '新興バイオテック' },
    summary: {
      en: 'Launch first-in-human and commercial safety operations rapidly without heavy IT overhead.',
      ja: '大規模IT体制なしで、治験から商用化までの安全性運用を迅速に立ち上げ。',
    },
    timeline: { en: '8–12 weeks go-live', ja: '8〜12週間で稼働' },
    recommendedModules: ['PV Intake', 'PV Reports', 'PV DataHub'],
    keyResult: { en: 'Ready for FDA & EMA filing on day one', ja: '初日からFDA・EMA申請に対応可能' },
  },
  {
    id: 'mid-pharma',
    name: { en: 'Mid-Size Pharma', ja: '中堅製薬企業' },
    summary: {
      en: 'Replace disconnected point tools and scale case intake across expanding global markets.',
      ja: '分断された個別ツールを統合し、拡大するグローバル市場の症例処理に対応。',
    },
    timeline: { en: '12–16 weeks rollout', ja: '12〜16週間で展開' },
    recommendedModules: ['PV Intake', 'PV Reports', 'PV Signal', 'PV Literature'],
    keyResult: { en: '40% lower case handling cost in year one', ja: '初年度で症例処理コストを40%削減' },
  },
  {
    id: 'enterprise',
    name: { en: 'Global Enterprise', ja: 'グローバル大手製薬' },
    summary: {
      en: 'Standardize multi-region pharmacovigilance governance, PVOne.AI, and executive analytics.',
      ja: '多地域のPVガバナンス、PVOne.AI、経営分析を全社規模で標準化。',
    },
    timeline: { en: 'Phased global program', ja: '段階的グローバル展開' },
    recommendedModules: ['PV DataHub', 'PVOne.AI', 'PV Signal', 'PV Insights', 'PV Archive'],
    keyResult: { en: 'Single inspection-ready standard across 40+ markets', ja: '40以上の市場で単一の査察対応基準を確立' },
  },
  {
    id: 'cro',
    name: { en: 'CRO Partners', ja: 'CROパートナー' },
    summary: {
      en: 'Serve multi-sponsor safety portfolios with tenant isolation, SLA dashboards, and AI speed.',
      ja: 'テナント分離、SLAダッシュボード、AI高速化で複数スポンサー案件を効率運用。',
    },
    timeline: { en: '6–10 weeks onboarding', ja: '6〜10週間でオンボード' },
    recommendedModules: ['PV Intake', 'PV Reconciliation', 'PV Quality', 'PV Insights'],
    keyResult: { en: '3x sponsor capacity without proportional headcount', ja: '人員増を抑えて3倍の受託処理能力を実現' },
  },
];

export const PVONE_COMPARISON = [
  {
    step: { en: 'Case extraction & coding', ja: '症例抽出・コード化' },
    manualMin: 18,
    aiMin: 3,
    note: { en: 'Source-cited MedDRA & WHODrug suggestions', ja: '根拠付きMedDRA・WHODrug候補提示' },
  },
  {
    step: { en: 'Clinical narrative drafting', ja: '症例ナラティブ作成' },
    manualMin: 22,
    aiMin: 4,
    note: { en: 'Structured EN/JA draft ready for MD sign-off', ja: '医師確認済みにできる日英構造化草案' },
  },
  {
    step: { en: 'Signal prioritization', ja: 'シグナル優先順位付け' },
    manualMin: 35,
    aiMin: 9,
    note: { en: 'Duplicate & background noise filtered automatically', ja: '重複・背景ノイズを自動フィルタリング' },
  },
  {
    step: { en: 'QC verification & lineage', ja: 'QC検証・根拠追跡' },
    manualMin: 15,
    aiMin: 3,
    note: { en: 'Field-level audit trace captured automatically', ja: '項目単位の監査証跡を自動記録' },
  },
];

export const RECORDINGS: RecordingItem[] = [
  {
    id: 'overview',
    title: { en: '90-Second Platform Overview', ja: '90秒 プラットフォーム概要' },
    moduleLabel: 'Unified Safety Platform',
    durationSec: 90,
    durationText: '1:30',
    thumbnail: IMAGES.heroUnified,
    sceneTheme: 'platform',
    summary: {
      en: 'See how intake, reporting, signal, and PV DataHub connect inside one intuitive interface.',
      ja: '症例受付・規制報告・シグナル管理・PV DataHubの統合画面をご覧いただけます。',
    },
    chapters: [
      {
        startSec: 0,
        label: { en: 'Unified architecture', ja: '統合アーキテクチャ' },
        caption: {
          en: 'RxLogix replaces disconnected point solutions with one validated safety workspace.',
          ja: 'RxLogixは分断された個別ツールを単一の検証済み安全性ワークスペースへ統合します。',
        },
        highlightMetric: '14',
        highlightLabel: { en: 'Connected modules', ja: '連携モジュール' },
      },
      {
        startSec: 30,
        label: { en: 'Shared PV DataHub', ja: '共有PV DataHub' },
        caption: {
          en: 'Every case entered once flows automatically to reporting, signal, and executive analytics.',
          ja: '一度登録された症例データは規制報告・シグナル評価・経営分析へ自動連携されます。',
        },
        highlightMetric: '1x',
        highlightLabel: { en: 'Data entry source', ja: '単一データ登録' },
      },
      {
        startSec: 60,
        label: { en: 'Inspection-ready control', ja: '査察対応の統制' },
        caption: {
          en: 'Complete audit trails satisfy FDA, EMA, and PMDA inspections without manual assembly.',
          ja: '完全な監査証跡により、手作業の集計なしでFDA・EMA・PMDA査察に対応します。',
        },
        highlightMetric: '99.4%',
        highlightLabel: { en: 'On-time submissions', ja: '期限内提出率' },
      },
    ],
  },
  {
    id: 'pv-intake',
    title: { en: 'PV Intake: Multichannel AI Triage', ja: 'PV Intake：マルチチャネルAIトリアージ' },
    moduleLabel: 'PV Intake',
    durationSec: 75,
    durationText: '1:15',
    thumbnail: IMAGES.videoBriefing,
    sceneTheme: 'intake',
    summary: {
      en: 'Watch emails and PDF reports convert into structured, duplicate-checked ICSR cases.',
      ja: 'メールやPDF報告書が重複チェック済みの構造化ICSRへ自動変換される流れを確認。',
    },
    chapters: [
      {
        startSec: 0,
        label: { en: 'Document ingestion', ja: '文書自動取込' },
        caption: {
          en: 'Incoming PDFs, CIOMS forms, and emails are parsed immediately with confidence scores.',
          ja: '受信したPDF・CIOMS様式・メールを信頼度スコア付きで即時解析します。',
        },
        highlightMetric: '15+',
        highlightLabel: { en: 'Input formats', ja: '対応入力形式' },
      },
      {
        startSec: 28,
        label: { en: 'Duplicate check', ja: '重複チェック' },
        caption: {
          en: 'Matching engine highlights likely follow-ups before a reviewer ever opens the record.',
          ja: '担当者が開く前にフォローアップ候補や重複症例を自動ハイライトします。',
        },
        highlightMetric: '-52%',
        highlightLabel: { en: 'Triage time', ja: 'トリアージ時間' },
      },
      {
        startSec: 52,
        label: { en: 'One-click routing', ja: 'ワンクリック連携' },
        caption: {
          en: 'Validated cases push straight into your safety database with complete source citations.',
          ja: '確認済み症例は元文書引用リンク付きで基幹安全性DBへ即時転送されます。',
        },
        highlightMetric: '100%',
        highlightLabel: { en: 'Field traceability', ja: '項目トレーサビリティ' },
      },
    ],
  },
  {
    id: 'pv-reports',
    title: { en: 'PV Reports: Global Regulatory Submissions', ja: 'PV Reports：グローバル規制報告' },
    moduleLabel: 'PV Reports',
    durationSec: 80,
    durationText: '1:20',
    thumbnail: IMAGES.heroGlobal,
    sceneTheme: 'reports',
    summary: {
      en: 'Explore automated DSUR/PSUR templates, calendar control, and zero-copy data lineage.',
      ja: 'DSUR/PSURテンプレート自動化、スケジュール管理、データリネージュを紹介。',
    },
    chapters: [
      {
        startSec: 0,
        label: { en: 'Calendar governance', ja: 'スケジュール統制' },
        caption: {
          en: 'Track every global submission deadline across US, EU, and Japan from one clear timeline.',
          ja: '米国・欧州・日本の全提出期限を単一のタイムラインで可視化・管理します。',
        },
        highlightMetric: '99.4%',
        highlightLabel: { en: 'On-time rate', ja: '期限内達成率' },
      },
      {
        startSec: 30,
        label: { en: 'Template authoring', ja: 'テンプレート作成' },
        caption: {
          en: 'Pull verified tables directly from PV DataHub without fragile spreadsheet exports.',
          ja: '不安定な表計算出力を介さず、検証済み集計表をPV DataHubから直接取得します。',
        },
        highlightMetric: '-45%',
        highlightLabel: { en: 'Drafting hours', ja: '作成工数' },
      },
      {
        startSec: 58,
        label: { en: 'Automated dispatch', ja: '自動送信確認' },
        caption: {
          en: 'Package and verify acknowledgements for FDA, EMA, and PMDA automatically.',
          ja: 'FDA・EMA・PMDA向けの送信パッケージ作成と受領確認を自動化します。',
        },
        highlightMetric: 'E2B R3',
        highlightLabel: { en: 'Global profiles', ja: '各国プロファイル' },
      },
    ],
  },
  {
    id: 'pv-signal',
    title: { en: 'PV Signal: Accelerated Risk Review', ja: 'PV Signal：迅速リスク評価' },
    moduleLabel: 'PV Signal',
    durationSec: 70,
    durationText: '1:10',
    thumbnail: IMAGES.heroVelocity,
    sceneTheme: 'signal',
    summary: {
      en: 'Move from raw disproportionality alerts to defensible medical decisions faster.',
      ja: '不均衡分析アラートから根拠ある医学的判断までを迅速に進行する流れを実演。',
    },
    chapters: [
      {
        startSec: 0,
        label: { en: 'Automated mining', ja: '自動マイニング' },
        caption: {
          en: 'Continuously scan internal, FAERS, and EVDAS datasets for emerging safety patterns.',
          ja: '自社・FAERS・EVDASデータを継続スキャンし、新規安全性パターンを抽出します。',
        },
        highlightMetric: '3x',
        highlightLabel: { en: 'Review speed', ja: '評価スピード' },
      },
      {
        startSec: 35,
        label: { en: 'Medical adjudication', ja: '医学的判定' },
        caption: {
          en: 'Document clinical rationale, linked RMP actions, and committee approvals in one record.',
          ja: '臨床的根拠、RMP対策、委員会承認を単一レコードへ体系的に記録します。',
        },
        highlightMetric: '100%',
        highlightLabel: { en: 'Audit history', ja: '監査履歴' },
      },
    ],
  },
  {
    id: 'pv-datahub',
    title: { en: 'PV DataHub: Unified Data Core', ja: 'PV DataHub：統合データコア' },
    moduleLabel: 'PV DataHub',
    durationSec: 65,
    durationText: '1:05',
    thumbnail: IMAGES.platformDatahub,
    sceneTheme: 'datahub',
    summary: {
      en: 'Understand how one harmonized data layer fuels analytics, AI, and partner exchange.',
      ja: '単一データ層がいかに分析・AI・提携先連携を支えるかをわかりやすく解説。',
    },
    chapters: [
      {
        startSec: 0,
        label: { en: 'Canonical model', ja: '標準データモデル' },
        caption: {
          en: 'Consolidate clinical, spontaneous, and dictionary data into a single governed schema.',
          ja: '治験・自発報告・辞書データを単一の統制スキーマへ統合します。',
        },
        highlightMetric: '-80%',
        highlightLabel: { en: 'Manual scripts', ja: '手動スクリプト' },
      },
      {
        startSec: 32,
        label: { en: 'Open API delivery', ja: 'オープンAPI連携' },
        caption: {
          en: 'Serve clean safety insights directly to enterprise BI and regulatory partners.',
          ja: 'クリーンな安全性指標を企業BIや規制提携先へ直接API供給します。',
        },
        highlightMetric: 'Real-time',
        highlightLabel: { en: 'Sync cadence', ja: '同期頻度' },
      },
    ],
  },
  {
    id: 'pvone-ai',
    title: { en: 'PVOne.AI: Guardrailed Case Narratives', ja: 'PVOne.AI：監査対応ナラティブ作成' },
    moduleLabel: 'PVOne.AI',
    durationSec: 85,
    durationText: '1:25',
    thumbnail: IMAGES.heroAi,
    sceneTheme: 'ai',
    summary: {
      en: 'Inspect human-in-the-loop AI extraction and bilingual narrative drafting with citations.',
      ja: '引用元付きAI抽出および人間確認を前提とした日英ナラティブ作成を確認。',
    },
    chapters: [
      {
        startSec: 0,
        label: { en: 'Citation highlights', ja: '根拠ハイライト' },
        caption: {
          en: 'Every AI-drafted sentence links straight back to the verified source case field.',
          ja: 'AIが生成した全文章は検証済みの元症例項目へ直接リンクされます。',
        },
        highlightMetric: '4 min',
        highlightLabel: { en: 'Draft duration', ja: '草案作成時間' },
      },
      {
        startSec: 40,
        label: { en: 'Human sign-off', ja: '専門家承認' },
        caption: {
          en: 'Safety physicians approve, refine, and lock outputs under 21 CFR Part 11 controls.',
          ja: '安全性医師が21 CFR Part 11統制下で承認・修正・確定を行います。',
        },
        highlightMetric: 'Part 11',
        highlightLabel: { en: 'Compliant control', ja: '準拠統制' },
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote: {
      en: 'Moving intake, literature, and aggregate reports onto one RxLogix platform cut our manual reconciliation workload almost immediately and simplified our EMA inspection.',
      ja: '受付・文献監視・定期報告をRxLogixに統合したことで、手動突合工数が大幅に削減され、EMA査察対応も極めてスムーズになりました。',
    },
    author: 'Dr. Elena Lindqvist',
    role: { en: 'VP, Global Pharmacovigilance & QPPV', ja: 'グローバルファーマコビジランス担当VP・QPPV' },
    org: 'Nordic BioTherapeutics',
    metric: { en: '42% faster cycle time in 6 months', ja: '6か月で処理サイクル42%短縮' },
  },
  {
    quote: {
      en: 'PVOne.AI gave our medical writers verified source-cited drafts in minutes—cutting narrative turnaround dramatically while keeping full physician control.',
      ja: 'PVOne.AIにより根拠リンク付き草案を数分で作成でき、医師の最終管理を維持しながらナラティブ作成時間を劇的に短縮できました。',
    },
    author: 'Kenji Takahashi',
    role: { en: 'Head of Drug Safety Operations', ja: '医薬品安全性運用責任者' },
    org: 'Kuroda Life Sciences',
    metric: { en: '22 min → 4 min narrative drafting', ja: 'ナラティブ作成 22分 → 4分' },
  },
];

export const TRUST_STANDARDS = [
  { title: 'ISO 27001', note: { en: 'Information Security Certified', ja: '情報セキュリティ認証' } },
  { title: 'SOC 2 Type II', note: { en: 'Independent Cloud Controls', ja: '独立クラウド統制監査' } },
  { title: '21 CFR Part 11', note: { en: 'Electronic Records & Signatures', ja: '電子記録・電子署名準拠' } },
  { title: 'GxP Validated', note: { en: 'Continuous IQ/OQ/PQ Evidence', ja: '継続的IQ/OQ/PQ証跡' } },
];

export const GLOBAL_OFFICES = [
  { city: 'Princeton, NJ', region: { en: 'North America Headquarters', ja: '北米本社' } },
  { city: 'London', region: { en: 'European Operations', ja: '欧州拠点' } },
  { city: 'Tokyo', region: { en: 'Japan & PMDA Solutions', ja: '日本・PMDAソリューション' } },
  { city: 'Bengaluru', region: { en: 'Engineering & Innovation', ja: '開発・イノベーション拠点' } },
];

export const UI_COPY = {
  nav: {
    platform: { en: 'Platform', ja: '基盤' },
    modules: { en: 'Modules', ja: '製品群' },
    pvone: { en: 'PVOne.AI', ja: 'PVOne.AI' },
    interact: { en: 'Interact', ja: '動画' },
    company: { en: 'Company', ja: '企業情報' },
    requestDemo: { en: 'Request Demo', ja: 'デモ依頼' },
  },
  utility: {
    searchPlaceholder: { en: 'Search modules, domains, videos...', ja: '製品・ドメイン・動画を検索...' },
    searchShort: { en: 'Search', ja: '検索' },
    pauseSlide: { en: 'Pause slider', ja: 'スライド停止' },
    playSlide: { en: 'Play slider', ja: 'スライド再生' },
    prevSlide: { en: 'Previous slide', ja: '前のスライド' },
    nextSlide: { en: 'Next slide', ja: '次のスライド' },
  },
  sections: {
    platformKicker: { en: 'Unified Safety Platform', ja: '統合安全性プラットフォーム' },
    platformTitle: {
      en: 'One architecture from intake to global authority submission.',
      ja: '症例受付から規制当局提出までを貫く単一アーキテクチャ。',
    },
    platformSub: {
      en: 'Select any layer to inspect how data flows cleanly across channels, AI governance, and regulatory output.',
      ja: '各レイヤーを選択すると、データ収集・AI統制・規制出力の連携を確認できます。',
    },
    modulesKicker: { en: '14 Connected Modules', ja: '14の連携モジュール' },
    modulesTitle: {
      en: 'Three core products, PV DataHub, and ten specialized extensions.',
      ja: '3つの主要製品、PV DataHub、そして10の専門拡張モジュール。',
    },
    modulesSub: {
      en: 'Filter by focus area or open any module to review regional availability, play its recording, or request a live demo.',
      ja: 'カテゴリ絞り込みまたは各モジュール選択で、提供地域・動画再生・デモ依頼へすぐ進めます。',
    },
    domainsKicker: { en: 'Domains & Solutions', ja: 'ドメイン・導入ソリューション' },
    domainsTitle: {
      en: 'Eight safety domains tailored to your organization stage.',
      ja: '企業規模とフェーズに適合する8つの安全性ドメイン。',
    },
    aiKicker: { en: 'PVOne.AI', ja: 'PVOne.AI' },
    aiTitle: {
      en: 'Agentic intelligence designed for regulated safety decisions.',
      ja: '規制下の安全性判断のために設計されたインテリジェンス。',
    },
    aiSub: {
      en: 'Compare manual legacy processing against PVOne.AI-assisted workflows with full human oversight and citation lineage.',
      ja: '従来の手作業とPVOne.AI支援ワークフローを比較。人間の最終承認と根拠追跡を完全維持します。',
    },
    interactKicker: { en: 'Interactive Walkthroughs', ja: 'インタラクティブ動画' },
    interactTitle: {
      en: 'Watch the platform in action—no login required.',
      ja: 'ログイン不要で、製品の動きをその場で確認。',
    },
    interactSub: {
      en: 'Select any recording below to play a guided product walkthrough with bilingual English and Japanese captions.',
      ja: '下のリストから動画を選ぶと、日英字幕付きのプロダクトツアーが即座に再生されます。',
    },
    valueKicker: { en: 'Business Value Estimator', ja: '導入効果シミュレーター' },
    valueTitle: {
      en: 'Quantify your annual safety efficiency gain.',
      ja: '年間の安全性業務効率化インパクトを試算。',
    },
    valueSub: {
      en: 'Adjust your operational inputs to estimate hours saved, projected cost reduction, and your recommended rollout path.',
      ja: '業務ボリュームを調整すると、削減時間・コスト試算・推奨導入構成を即時算出します。',
    },
    companyKicker: { en: 'Company & Assurance', ja: '企業情報・信頼性' },
    companyTitle: {
      en: 'Built by pharmacovigilance specialists for global life sciences.',
      ja: '世界中のライフサイエンス企業のために、PV専門家が構築。',
    },
  },
  cta: {
    watchRecording: { en: 'Watch recording', ja: '動画を再生' },
    requestDemoModule: { en: 'Request demo for this module', ja: 'この製品でデモ依頼' },
    sendEstimate: { en: 'Send estimate with demo request', ja: '試算結果付きでデモ依頼' },
    bottomTitle: {
      en: 'See your safety workflow running on RxLogix.',
      ja: '貴社の安全性業務をRxLogix上で体感してください。',
    },
    bottomSub: {
      en: 'Schedule a focused 30-minute session tailored to your case volume, regions, and target modules.',
      ja: '症例数・対象地域・導入候補モジュールに合わせた30分の個別デモをご案内します。',
    },
  },
};
