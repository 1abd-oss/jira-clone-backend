import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IssuesService } from './issues.service';

@Controller('issues')
@UseGuards(AuthGuard('jwt'))
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Post()
  create(
    @Request() req,
    @Body()
    body: {
      title: string;
      description?: string;
      priority?: 'low' | 'medium' | 'high';
      status?: 'todo' | 'in_progress' | 'in_review' | 'done';
      project: string;
      dueDate?: string | null;
      labels?: string[];
    },
  ) {
    console.log('🟢 IssuesController.create()', body);
    return this.issuesService.create(body, req.user.userId);
  }

  @Get('project/:projectId')
  findByProject(@Param('projectId') projectId: string) {
    console.log('🟣 IssuesController.findByProject()', projectId);
    return this.issuesService.findByProject(projectId);
  }
  @Patch(':id')
updateIssue(
  @Param('id') id: string,
  @Body()
  body: {
    title?: string;
    description?: string;
    priority?: 'low' | 'medium' | 'high';
    status?: 'todo' | 'in_progress' | 'in_review' | 'done';
    dueDate?: string | null;
    labels?: string[];
    assignee?: string | null;
  },
) {
  return this.issuesService.updateIssue(id, body);
}


  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: 'todo' | 'in_progress' | 'in_review' | 'done' },
  ) {
    return this.issuesService.updateStatus(id, body.status);
  }
}
