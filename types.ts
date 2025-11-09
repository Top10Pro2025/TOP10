import type React from 'react';

export type ScriptType = 'technical' | 'relaxed';

export interface SlideData {
  id: number;
  type: 'title' | 'point' | 'closing';
  slide: {
    title: string;
    subtitle?: string;
    points?: string[];
    quote?: string;
    imageComponent?: React.FC;
  };
  technicalScript: {
    title: string;
    content: string[];
  };
  relaxedScript: {
    title: string;
    content: string[];
  };
}
