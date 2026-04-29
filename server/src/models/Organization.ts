import mongoose, { Schema, Document } from 'mongoose';

export interface IOrganization extends Document {
  name: string;
  acronym: string;
  description: string;
  category: string;
  logo?: string;
  adviser?: string;
  status: 'active' | 'inactive';
}

const organizationSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true, trim: true },
    acronym: { type: String, required: true, uppercase: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    logo: { type: String },
    adviser: { type: String },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
  },
  { timestamps: true }
);

export default mongoose.model<IOrganization>('Organization', organizationSchema);