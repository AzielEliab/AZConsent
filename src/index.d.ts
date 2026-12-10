export interface Input {
  grantId: string;
  subject: string;
  requestedSubject: string;
  purpose: string;
  requestedPurpose: string;
  expiresAt: number;
  now: number;
  revoked: boolean;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;
