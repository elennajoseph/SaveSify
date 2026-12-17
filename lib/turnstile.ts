import { serverConfig } from '@/lib/config';

export interface TurnstileVerification {
  verified: boolean;
  mode: 'live' | 'placeholder';
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<TurnstileVerification> {
  if (!serverConfig.enableTurnstile || !serverConfig.turnstileSecretKey) {
    return { verified: true, mode: 'placeholder' };
  }

  if (!token || token.trim().length < 8) {
    return { verified: false, mode: 'live' };
  }

  try {
    const body = new URLSearchParams({
      secret: serverConfig.turnstileSecretKey,
      response: token.trim(),
    });
    if (remoteIp) {
      body.set('remoteip', remoteIp);
    }

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });

    if (!res.ok) {
      return { verified: false, mode: 'live' };
    }
    const data = (await res.json()) as { success?: boolean };
    return { verified: Boolean(data.success), mode: 'live' };
  } catch {
    return { verified: false, mode: 'live' };
  }
}
