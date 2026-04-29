export interface StudentDocument {
  _id: string;
  title: string;
  fileUrl: string;
  fileType: string;
  status: 'pending' | 'approved' | 'rejected';
  remarks?: string;
}