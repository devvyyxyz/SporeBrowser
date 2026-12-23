export interface Mod {
  unique: string;
  displayName: string;
  description: string;
  version: string;
  isExperimental: boolean;
  requiresGalaxyReset: boolean;
  causesSaveDataDependency: boolean;
  author: string;
  repoUrl: string;
  projectUrl: string | null;
  downloadUrl: string | null;
  downloadName: string | null;
  publishedAt: Date | null;
  downloads: number | null;
}

export interface ModsPageResult {
  mods: Mod[];
  fetchedAt: number;
  cached: boolean;
  partial: boolean;
  error: string | null;
  total: number;
  scanned: number;
  errors: number;
}

export interface Creation {
  id: string;
  name: string;
  author: string;
  type: "creature" | "building" | "vehicle" | "adventure";
  stage: "cell" | "creature" | "tribe" | "civilization" | "space";
  popularity: number;
  rating: number;
  featured: boolean;
  screenshots: boolean;
  requires: string[];
  tags: string[];
  description?: string | null;
  imageUrl?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface CreationDetail extends Creation {
  largeImageUrl: string | null;
  tags: string[];
  parent: string | null;
  subtype: string | null;
}

export interface CreationsPageResult {
  creations: Creation[];
  fetchedAt: number;
  cached: boolean;
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
  error: string | null;
}

export interface ApiError extends Error {
  name: string;
  status?: number;
  cause?: Error;
  reset?: Date | null;
}

export interface PaginationParams {
  page?: number;
  perPage?: number;
}

export interface SearchParams {
  query?: string;
  author?: string;
}

export interface SortOption {
  id: string;
  label: string;
  icon: string;
  field: keyof Creation | null;
  defaultDirection: "asc" | "desc";
}

export interface SortState {
  id: string;
  direction: "asc" | "desc";
}
