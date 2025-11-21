import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { IssuesService } from './issues.service';
import { IssuesController } from './issues.controller';

import { Issue, IssueSchema } from './issues.schema';
import { Project, ProjectSchema } from '../projects/projects.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Issue.name, schema: IssueSchema },
      { name: Project.name, schema: ProjectSchema }, // ✅ REQUIRED
    ]),
  ],
  providers: [IssuesService],
  controllers: [IssuesController],
})
export class IssuesModule {}
