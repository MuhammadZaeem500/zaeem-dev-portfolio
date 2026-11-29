// Project Details Types
export interface ProjectImplementation {
  title: string;
  desc: string;
}

export interface ProjectStackItem {
  title: string;
  items: string[];
}

export interface ProjectDetail {
  title: string;
  liveUrl?: string;
  githubUrl?: string;
  implementations: ProjectImplementation[];
  stack: ProjectStackItem[];
}

export interface ProjectDetailsRecord {
  [key: number]: ProjectDetail;
}

// Component Props
export interface ProjectDetailsProps {
  projectId: number | null;
}
