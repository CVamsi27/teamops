import { ForbiddenException } from '@nestjs/common';
import { TeamService } from './team.service';

describe('TeamService', () => {
  it('updateForUser: forbids non-admin member', async () => {
    const repo = {
      findOne: jest.fn().mockResolvedValue({ id: 't1', name: 'Team', createdAt: '', updatedAt: '' }),
      update: jest.fn(),
      delete: jest.fn(),
      createWithMembership: jest.fn(),
      findByUserId: jest.fn(),
    } as any;

    const membershipRepo = {
      findByUserAndTeam: jest.fn().mockResolvedValue({ role: 'MEMBER' }),
      updateRole: jest.fn(),
    } as any;

    const prisma = {} as any;

    const service = new TeamService(repo, membershipRepo, prisma);

    await expect(service.updateForUser('t1', { name: 'New' }, 'u1')).rejects.toBeInstanceOf(
      ForbiddenException
    );
  });
});

