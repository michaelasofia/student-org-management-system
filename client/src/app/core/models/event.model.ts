import { Organization } from './organization.model';

export interface OrgEvent {
  _id: string;
  title: string;
  description: string;
  organization: Organization;
  date: string;
  location: string;
  image?: string;
  attendees: string[];
}