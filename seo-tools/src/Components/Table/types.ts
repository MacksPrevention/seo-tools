export interface SerpResult {
  title: string;
  description: string;
  url: string;
  domain: string;
  snippetLength: number;
  ctrTags?: string[];
}

export interface AnalysisResult {
  title: string;
  description: string;
  headings: Record<string, string[]>;
  checks: {
    titleLength: number;
    descriptionLength: number;
    titleMissing: boolean;
    descriptionMissing: boolean;
    multipleH1: boolean;
  };
}

export interface IndexCheckResult {
  url: string;
  indexed: boolean;
  snippet?: string;
  error?: string;
}
