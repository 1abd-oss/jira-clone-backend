import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Issue, IssueDocument } from './issues.schema';
import { Project } from '../projects/projects.schema';

@Injectable()
export class IssuesService {
  constructor(
    @InjectModel(Issue.name)
    private readonly issueModel: Model<IssueDocument>,

    @InjectModel(Project.name)
    private readonly projectModel: Model<Project>,
  ) {}

  /** CREATE ISSUE */
  async create(
    data: {
      title: string;
      description?: string;
      priority?: 'low' | 'medium' | 'high';
      status?: 'todo' | 'in_progress' | 'in_review' | 'done';
      project: string;
      dueDate?: string | null;
      labels?: string[];
      assignee?: string; // <-- add this if you support assignee
    },
    reporterId: string,
  ) {
    console.log('📥 IssuesService.create() called with:', data, 'reporter:', reporterId);

    const issue = new this.issueModel({
      title: data.title,
      description: data.description || '',
      priority: data.priority || 'medium',
      status: data.status || 'todo',
      project: new Types.ObjectId(data.project),
      reporter: new Types.ObjectId(reporterId),
      dueDate: data.dueDate || null,
      labels: data.labels || [],
      assignee: data.assignee ? new Types.ObjectId(data.assignee) : null,
    });

    const saved = await issue.save();

    /* -------------------------------------------------------
       🔥 IMPORTANT:
       If task has an assignee → add user to project members[]
    ------------------------------------------------------- */
    if (data.assignee) {
      await this.projectModel.updateOne(
        { _id: data.project },
        { $addToSet: { members: new Types.ObjectId(data.assignee) } }
      );
      console.log("👥 Added assignee to project members");
    }

    return saved;
  }

  /** PROJECT ISSUES */
  async findByProject(projectId: string) {
    return this.issueModel
      .find({ project: new Types.ObjectId(projectId) })
      .sort({ createdAt: 1 });
  }

  /** SINGLE ISSUE */
  async findOne(id: string) {
    const issue = await this.issueModel.findById(id);
    if (!issue) throw new NotFoundException('Issue not found');
    return issue;
  }

  /** UPDATE STATUS */
  async updateStatus(id: string, status: Issue['status']) {
    const issue = await this.issueModel.findById(id);
    if (!issue) throw new NotFoundException('Issue not found');

    issue.status = status;
    return issue.save();
  }
  async updateIssue(
  id: string,
  data: {
    title?: string;
    description?: string;
    priority?: 'low' | 'medium' | 'high';
    status?: 'todo' | 'in_progress' | 'in_review' | 'done';
    dueDate?: string | null;
    labels?: string[];
    assignee?: string | null;
  },
) {
  const issue = await this.issueModel.findById(id);
  if (!issue) throw new NotFoundException('Issue not found');

  if (data.title !== undefined) issue.title = data.title;
  if (data.description !== undefined) issue.description = data.description;
  if (data.priority !== undefined) issue.priority = data.priority;
  if (data.status !== undefined) issue.status = data.status;
 if (data.dueDate !== undefined) {
  issue.dueDate = data.dueDate ? new Date(data.dueDate) : null;
}

  if (data.labels !== undefined) issue.labels = data.labels;

  if (data.assignee !== undefined) {
    issue.assignee = data.assignee ? new Types.ObjectId(data.assignee) : null;
  }

  return issue.save();
}

}
