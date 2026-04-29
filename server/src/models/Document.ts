import mongoose, { Schema, Document } from 'mongoose';

export interface IDocument extends Document {
  user: mongoose.Types.ObjectId;
  organization: mongoose.Types.ObjectId;
  title: string;
  fileUrl: string;
  fileType: string;
  status: 'pending' | 'approved' | 'rejected';
  remarks?: string;
}

const documentSchema = new Schema<IDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    organization: { type: Schema.Types.ObjectId, ref: 'Organization', required: true },
    title: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileType: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    remarks: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model<IDocument>('Document', documentSchema);