import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  category: string;
  name: string;
  level: number;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema: Schema = new Schema({
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  level: {
    type: Number,
    required: [true, 'Level is required'],
    min: 0,
    max: 100,
  },
  icon: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema);