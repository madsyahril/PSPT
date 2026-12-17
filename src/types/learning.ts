export type UdlTheme = 'light' | 'dark' | 'high-contrast';

export type NavSectionId = 'materi' | 'kuis' | 'games' | 'kasus' | 'rubrik';

export interface HistoryEra {
  id: string;
  eraLabel: string;
  yearRange: string;
  title: string;
  pioneer: string;
  principle: string;
  strengths: string[];
  limitations: string[];
  tvImpact: string;
  visualDescription: string;
}

export interface CameraTypeItem {
  id: string;
  name: string;
  category: 'lapangan' | 'studio' | 'sinema' | 'hibrida';
  categoryLabel: string;
  sensorAndLens: string;
  idealUse: string;
  advantages: string[];
  tradeoffs: string[];
  visualDescription: string;
}

export interface NewsGearItem {
  id: string;
  name: string;
  group: 'kamera' | 'audio' | 'cahaya' | 'studio' | 'transmisi';
  groupLabel: string;
  role: string;
  whenUsed: string;
  keyTip: string;
}

export interface CrewRoleItem {
  id: string;
  roleName: string;
  context: 'Breaking News' | 'Wawancara Lapangan' | 'Studio Berita';
  responsibilities: string[];
  coordination: string;
}

export interface DslrMirrorlessSpec {
  aspect: string;
  dslr: string;
  mirrorless: string;
  productionImpact: string;
}

export interface SupportGearItem {
  id: string;
  name: string;
  category: 'penyangga' | 'stabilizer' | 'gerakan' | 'optik-daya';
  recommendedMovements: string[];
  description: string;
  safetyNote: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  visualDescription?: string;
}

export interface NewsMission {
  id: string;
  title: string;
  scenario: string;
  environmentTag: string;
  requiredChoices: {
    camera: string;
    audio: string;
    lightingOrTransmission: string;
    support: string;
  };
  idealReasoning: string;
  visualDescription: string;
}

export interface ExposureChallenge {
  id: string;
  title: string;
  scene: 'studio-terang' | 'liputan-malam' | 'olahraga-cepat' | 'wawancara-jalan';
  targetBrief: string;
  check: (params: {
    aperture: number;
    shutterDenom: number;
    iso: number;
    support: string;
  }) => { passed: boolean; feedback: string };
}

export interface CaseStudyItem {
  id: string;
  title: string;
  contextLabel: string;
  problemStatement: string;
  guidingQuestions: string[];
  scaffoldingHint: string;
  modelAnswer: string;
  keyChecklist: string[];
}

export interface RubricCriterion {
  id: string;
  aspect: string;
  levels: {
    4: string;
    3: string;
    2: string;
    1: string;
  };
}

export interface RubricDomain {
  id: string;
  title: string;
  weightPercent: number;
  criteria: RubricCriterion[];
}
