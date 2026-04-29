import { ForbiddenException } from '@nestjs/common';
import { ProjectService } from './project.service';

describe('ProjectService', () => {
  it('removeForUser: forbids non-lead member', async () => {
    const repo = {
      findOne: jest.fn().mockResolvedValue({ id: 'p1', name: 'Proj', teamId: 't1', createdById: 'u1', createdAt: '', updatedAt: '' }),
      delete: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
      findByTeamId: jest.fn(),
      findAll: jest.fn(),
    } as any;

    const membershipRepo = {
      findByUserAndProject: jest.fn().mockResolvedValue({ role: 'CONTRIBUTOR' }),
      findAllByProjectIdWithUser: jest.fn(),
      create: jest.fn(),
      updateRole: jest.fn(),
      delete: jest.fn(),
    } as any;

    const prisma = { task: { findMany: jest.fn() } } as any;

    const service = new ProjectService(repo, membershipRepo, prisma);

    await expect(service.removeForUser('p1', 'u1')).rejects.toBeInstanceOf(ForbiddenException);
  });
});

