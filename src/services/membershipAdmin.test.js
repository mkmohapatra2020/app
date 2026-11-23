/** Admin membership calls: user lookup and plan assignment hit the right URLs with the login token. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { httpClient } from './httpClient.js';
import { membershipService } from './membershipService.js';

afterEach(() => vi.restoreAllMocks());

describe('admin membership service', () => {
  it('looks a user up by email or by numeric ID', async () => {
    const get = vi.spyOn(httpClient, 'get').mockResolvedValue({ success: true, status: 200, data: { success: true, data: {
      userId: 12, email: 'a@b.com', displayName: 'Subas', role: 'User', isActive: true, planCode: 'FREE', planName: 'Free', allocated: 2, consumed: 1, remaining: 1,
    } } });
    const res = await membershipService.lookupUser({ term: ' a@b.com ' });
    expect(get.mock.calls[0][0]).toMatch(/\/admin\/users\/lookup\?email=a%40b\.com$/);
    expect(get.mock.calls[0][1]).toMatchObject({ auth: true });
    expect(res.data).toMatchObject({ userId: 12, email: 'a@b.com', isActive: true, planCode: 'FREE', remaining: 1 });
    await membershipService.lookupUser({ term: '12' });
    expect(get.mock.calls[1][0]).toMatch(/\/admin\/users\/lookup\?userId=12$/);
  });

  it('assigns a plan with GET /admin/memberships/assign/{userId}/{planCode}', async () => {
    const get = vi.spyOn(httpClient, 'get').mockResolvedValue({ success: true, status: 200, data: { success: true, message: 'Membership assigned successfully.', data: {
      userId: 12, membershipId: 3, planCode: 'MAKER', planName: 'Maker', allocated: 15, consumed: 0, remaining: 16, monthlyCredits: 15, welcomeCredits: 1, membershipCreated: false,
    } } });
    const res = await membershipService.assignMembership({ userId: 12, planCode: 'MAKER' });
    expect(get.mock.calls[0][0]).toMatch(/\/admin\/memberships\/assign\/12\/MAKER$/);
    expect(get.mock.calls[0][1]).toMatchObject({ auth: true });
    expect(res.data).toMatchObject({ planCode: 'MAKER', monthlyCredits: 15, welcomeCredits: 1, remaining: 16 });
  });
});
