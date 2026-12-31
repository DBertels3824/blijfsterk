import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { ADMIN_EMAIL } from '@/lib/admin';
import { maakEnStuurFactuur } from '@/lib/factuur-versturen';

export const dynamic = 'force-dynamic';

// Alleen voor de beheerder: de factuur van een betaalde betaling (opnieuw) versturen.
// Normaal gaat de factuur vanzelf weg zodra Mollie de betaling meldt. Deze knop is er
// voor als dat niet lukte, of als de partner de mail kwijt is.
export async function POST(req: Request) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const service = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { data: { user } } = await service.auth.getUser(token);
  if (!user || user.email !== ADMIN_EMAIL) return NextResponse.json({ fout: 'Niet toegestaan.' }, { status: 403 });

  const { betalingId } = await req.json().catch(() => ({}));
  if (!betalingId) return NextResponse.json({ fout: 'Geen betaling opgegeven.' }, { status: 400 });

  const uitkomst = await maakEnStuurFactuur(service, betalingId, { opnieuw: true });
  return NextResponse.json(
    uitkomst.ok ? { ok: true, melding: uitkomst.melding } : { fout: uitkomst.melding },
    { status: uitkomst.ok ? 200 : 400 },
  );
}
