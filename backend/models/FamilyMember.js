import mongoose from 'mongoose';

const familyMemberSchema = new mongoose.Schema({
  rationCardId: { type: mongoose.Schema.Types.ObjectId, ref: 'RationCard', required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  relationship: { type: String, required: true },
  aadhaarNumber: { type: String, required: true },
  isHead: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('FamilyMember', familyMemberSchema);
