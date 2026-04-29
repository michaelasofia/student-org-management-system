import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { StudentDocument } from '../models/document.model';

@Injectable({ providedIn: 'root' })
export class DocumentService {
  constructor(private api: ApiService) {}

  uploadDocument(formData: FormData) {
    return this.api.post<StudentDocument>('/documents', formData);
  }

  myDocuments() {
    return this.api.get<StudentDocument[]>('/documents/my');
  }

  getDocuments() {
    return this.api.get<StudentDocument[]>('/documents');
  }

  updateStatus(id: string, status: string, remarks = '') {
    return this.api.patch<StudentDocument>(`/documents/${id}/status`, { status, remarks });
  }
}