export interface ProjectDetailsProps {
  projectId: number;
}

export interface ProjectImplementationItem {
  title: string;
  desc: string;
}

export interface ProjectStackGroup {
  title: string;
  items: string[];
}

export interface ProjectDetailEntry {
  title: string;
  liveUrl?: string;
  githubUrl?: string;
  implementations: ProjectImplementationItem[];
  stack: ProjectStackGroup[];
}

export type ProjectDetailsRecord = Record<number, ProjectDetailEntry>;
