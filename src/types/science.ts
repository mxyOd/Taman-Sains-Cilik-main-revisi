export type LabId = 'warna' | 'apung' | 'tanaman' | 'cuaca';

export type AppView = 'beranda' | 'eksperimen' | 'coba-nyata' | 'buku-stiker';

export type LabTab = 'simulasi' | 'coba-nyata';

export interface StickerItem {
  id: string;
  labId: LabId;
  kind: 'virtual' | 'nyata';
  title: string;
  subtitle: string;
  color: string;
  unlockHint: string;
}

export interface RealWorldMaterial {
  id: string;
  name: string;
  quantity: string;
  note: string;
}

export interface RealWorldStep {
  id: string;
  title: string;
  instruction: string;
}

export interface RealWorldActivity {
  title: string;
  duration: string;
  companionNote: string;
  safetyTip: string;
  materials: RealWorldMaterial[];
  steps: RealWorldStep[];
  whyItHappens: string;
  parentQuestions: string[];
  stickerId: string;
}

export interface ScienceModule {
  id: LabId;
  title: string;
  shortTitle: string;
  topicTag: string;
  ageRange: string;
  guideName: string;
  guideRole: string;
  storyPrompt: string;
  imageSrc: string;
  imageAlt: string;
  accentHex: string;
  virtualStickerId: string;
  realWorld: RealWorldActivity;
}

export interface ProgressState {
  unlockedStickers: string[];
  checkedRealSteps: Record<string, string[]>;
  completedMissions: string[];
}
