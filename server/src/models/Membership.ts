import mongoose, { Schema, Document } from 'mongoose';

export interface IMembership extends Document {
  user: mongoose.Types.ObjectId;
  organization: mongoose.Types.ObjectId;
  status: 'pending' | 'approved' | 'rejected';
  message?: string;
}

const membershipSchema = new Schema<IMembership>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    message: { type: String }
  },
  { timestamps: true }
);

membershipSchema.index({ user: 1, organization: 1 }, { unique: true });

export default mongoose.model<IMembership>('Membership', membershipSchema);