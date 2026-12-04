/** AI Design Studio without login: signed-out Studio calls carry this device's guest key. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { httpClient } from './httpClient.js';
import { session } from './session.js';
import { guestHeaders, guestKey, isGuest } from './guestKey.js';
import { aiWorkflowService } from './aiWorkflowService.js';

afterEach(() => { vi.restoreAllMocks(); session.clear(); });

describe('guest key', () => {
  it('is a stable random device key', () => {
    const k = guestKey();
    expect(k).toMatch(/^[a-f0-9]{32}$/);
    expect(guestKey()).toBe(k);
  });

  it('is sent on Studio calls only while signed out', async () => {
    const post = vi.spyOn(httpClient, 'post').mockResolvedValue({ success: true, status: 201, data: { requestId: '0d7a1c1e-1111-4222-8333-944455556666', status: 'Draft' } });
    expect(isGuest()).toBe(true);
    await aiWorkflowService.createDraft();
    expect(post.mock.calls[0][2].headers).toMatchObject({ 'X-Guest-Key': guestKey() });

    session.set({ token: 't', user: { id: 7, name: 'Member' } });
    expect(isGuest()).toBe(false);
    expect(guestHeaders()).toEqual({});
    await aiWorkflowService.createDraft();
    expect(post.mock.calls[1][2].headers?.['X-Guest-Key']).toBeUndefined();
  });
});
