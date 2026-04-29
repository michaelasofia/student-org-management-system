import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Organization, PaginatedOrganizations } from '../models/organization.model';

@Injectable({ providedIn: 'root' })
export class OrganizationService {
  constructor(private api: ApiService) {}

  getOrganizations(params: { page?: number; search?: string; category?: string }) {
    return this.api.get<PaginatedOrganizations>('/organizations', params);
  }

  getOrganization(id: string) {
    return this.api.get<Organization>(`/organizations/${id}`);
  }

  createOrganization(data: Partial<Organization>) {
    return this.api.post<Organization>('/organizations', data);
  }

  updateOrganization(id: string, data: Partial<Organization>) {
    return this.api.put<Organization>(`/organizations/${id}`, data);
  }

  deleteOrganization(id: string) {
    return this.api.delete<{ message: string }>(`/organizations/${id}`);
  }
}