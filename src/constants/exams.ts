export type ExamType = 'LGS' | 'YKS' | 'DGS' | 'KPSS';

export interface Subject {
  name: string;
  topics: { id: string; title: string; grade: number }[];
}

export const EXAM_DATA: Record<ExamType, Subject[]> = {
  YKS: [
    {
      name: "Matematik",
      topics: [
        { id: 'math-nums', title: 'Sayılar', grade: 9 },
        { id: 'math-funcs', title: 'Fonksiyonlar', grade: 10 },
        { id: 'math-trig', title: 'Trigonometri', grade: 11 },
        { id: 'math-calc', title: 'Türev / İntegral', grade: 12 },
      ]
    },
    {
      name: "Fizik",
      topics: [
        { id: 'phy-motion', title: 'Kuvvet ve Hareket', grade: 11 },
        { id: 'phy-elec', title: 'Elektrik ve Manyetizma', grade: 11 },
      ]
    },
    {
      name: "Kimya",
      topics: [
        { id: 'chem-atom', title: 'Modern Atom Teorisi', grade: 11 },
      ]
    }
  ],
  LGS: [
    {
      name: "Matematik",
      topics: [
        { id: 'lgs-math-1', title: 'Çarpanlar ve Katlar', grade: 8 },
        { id: 'lgs-math-2', title: 'Üslü İfadeler', grade: 8 },
        { id: 'lgs-math-3', title: 'Kareköklü İfadeler', grade: 8 },
      ]
    },
    {
      name: "Fen Bilimleri",
      topics: [
        { id: 'lgs-fen-1', title: 'Mevsimler ve İklim', grade: 8 },
        { id: 'lgs-fen-2', title: 'DNA ve Genetik Kod', grade: 8 },
      ]
    },
    {
      name: "Türkçe",
      topics: [
        { id: 'lgs-tr-1', title: 'Fiilimsiler', grade: 8 },
        { id: 'lgs-tr-2', title: 'Sözcükte Anlam', grade: 8 },
      ]
    }
  ],
  DGS: [
    {
      name: "Sayısal",
      topics: [
        { id: 'dgs-say-1', title: 'Temel Kavramlar', grade: 13 },
        { id: 'dgs-say-2', title: 'Problemler', grade: 13 },
      ]
    },
    {
      name: "Sözel",
      topics: [
        { id: 'dgs-soz-1', title: 'Sözel Mantık', grade: 13 },
        { id: 'dgs-soz-2', title: 'Paragrafta Anlam', grade: 13 },
      ]
    }
  ],
  KPSS: [
    {
      name: "Genel Yetenek",
      topics: [
        { id: 'kpss-gy-1', title: 'Matematik', grade: 14 },
        { id: 'kpss-gy-2', title: 'Türkçe', grade: 14 },
      ]
    },
    {
      name: "Genel Kültür",
      topics: [
        { id: 'kpss-gk-1', title: 'Tarih', grade: 14 },
        { id: 'kpss-gk-2', title: 'Coğrafya', grade: 14 },
        { id: 'kpss-gk-3', title: 'Vatandaşlık', grade: 14 },
      ]
    }
  ]
};
