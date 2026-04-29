import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { TaskService } from './task.service';

describe('TaskService', () => {
  it('create: forbids creating a project task without membership', async () => {
    const repo = {
      create: jest.fn(),
      findOneAccessibleToUser: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findAllAccessibleToUser: jest.fn(),
      findByAssigneeId: jest.fn(),
      findByProjectIdAccessibleToUser: jest.fn(),
    } as any;

    const activityService = { trackTaskActivity: jest.fn() } as any;
    const notificationService = { createFromApi: jest.fn() } as any;
    const membershipRepo = {
      findByUserAndProject: jest.fn().mockResolvedValue(null),
      findAllByProjectIdWithUser: jest.fn(),
    } as any;
    const prisma = { user: { findUnique: jest.fn() } } as any;

    const service = new TaskService(
      repo,
      activityService,
      notificationService,
      membershipRepo,
      prisma
    );

    await expect(
      service.create({
        title: 't',
        description: undefined,
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: undefined,
        projectId: 'proj_1',
        assigneeId: 'u1',
        createdById: 'u1',
      })
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('getForUser: returns NotFound when task not accessible', async () => {
    const repo = {
      findOneAccessibleToUser: jest.fn().mockResolvedValue(null),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findAllAccessibleToUser: jest.fn(),
      findByAssigneeId: jest.fn(),
      findByProjectIdAccessibleToUser: jest.fn(),
    } as any;

    const service = new TaskService(
      repo,
      { trackTaskActivity: jest.fn() } as any,
      { createFromApi: jest.fn() } as any,
      { findByUserAndProject: jest.fn(), findAllByProjectIdWithUser: jest.fn() } as any,
      { user: { findUnique: jest.fn() } } as any
    );

    await expect(service.getForUser('task_1', 'u1')).rejects.toBeInstanceOf(
      NotFoundException
    );
  });
});

