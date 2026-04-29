import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { OrgEvent } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  constructor(private api: ApiService) {}

  getEvents(search = '') {
    return this.api.get<OrgEvent[]>('/events', { search });
  }

  createEvent(formData: FormData) {
    return this.api.post<OrgEvent>('/events', formData);
  }

  joinEvent(id: string) {
    return this.api.post<OrgEvent>(`/events/${id}/join`, {});
  }
}