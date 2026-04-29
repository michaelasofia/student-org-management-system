export interface Organization {
  _id: string;
  name: string;
  acronym: string;
  description: string;
  category: string;
  logo?: string;
  adviser?: string;
  status: 'active' | 'inactive';
}

export interface PaginatedOrganizations {
  data: Organization[];
  page: number;
  pages: number;
  total: number;
}