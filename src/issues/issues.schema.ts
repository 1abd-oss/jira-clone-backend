import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type IssueDocument = Issue & Document;

@Schema({ timestamps: true })
export class Issue {
  @Prop({ required: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({
    enum: ['todo', 'in_progress', 'in_review', 'done'],
    default: 'todo',
  })
  status: 'todo' | 'in_progress' | 'in_review' | 'done';

  @Prop({
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  })
  priority: 'low' | 'medium' | 'high';

  @Prop({ type: Types.ObjectId, ref: 'Project', required: true })
  project: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  reporter: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  assignee: Types.ObjectId | null;                       // ✅ ADDED

  @Prop({ type: Date, default: null })
  dueDate: Date | null;                                  // keep as date

  @Prop({ type: [String], default: [] })
  labels: string[];
}

export const IssueSchema = SchemaFactory.createForClass(Issue);
