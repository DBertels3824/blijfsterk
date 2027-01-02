import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { PLEKKEN, type Plek } from '@/lib/feitenbank';
import { isGekoppeld, plaatsOp, type PlekStand } from '@/lib/socials-plaatsen';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;

// Dagelijkse taak: plaatst de goedgekeurde berichten van vandaag op de socials.
//
// - Alleen berichten met status 'goedgekeurd' of 'deels_geplaatst' en een dag van
//   vandaag of hooguit twee dagen terug. Oudere berichten plaatsen we niet meer vanzelf.
// - Zolang geen enkele plek gekoppeld is, doet deze taak niets.
// - Noodrem: hooguit tien berichten per keer.

const MAX_PER_KEER = 10;

// De datum in Nederland, als jjjj-mm-dd.
function datumNL(d: Date): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam' }).format(d);
}

type Rij = {
  id: string;
  tekst: string;
  bron: string | null;
  bijschrift: Partial<Record<Plek, string>>;
  plaatsing: Partial<Record<Plek, PlekStand>>;
};

export async function GET(req: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    if (req.headers.get('authorization') !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ fout: 'Niet toegestaan' }, { status: 401 });
    }
  }

  const gekoppeld = PLEKKEN.filter(isGekoppeld);
  if (gekoppeld.length === 0) return NextResponse.json({ ok: true, geplaatst: 0, reden: 'Geen plek gekoppeld.' });

  try {
    const service = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const vandaag = datumNL(new Date());
    const vanaf = datumNL(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000));

    const { data, error } = await service
      .from('social_berichten')
      .select('id, tekst, bron, bijschrift, plaatsing')
      .in('status', ['goedgekeurd', 'deels_geplaatst'])
      .gte('plaatsen_op', vanaf)
      .lte('plaatsen_op', vandaag)
      .order('plaatsen_op', { ascending: true })
      .limit(MAX_PER_KEER);
    if (error) throw error;

    let geplaatst = 0;
    for (const rij of (data || []) as Rij[]) {
      const plaatsing = { ...(rij.plaatsing || {}) };
      for (const plek of PLEKKEN) {
        if (plaatsing[plek]?.stand === 'geplaatst') continue;
        plaatsing[plek] = await plaatsOp(plek, { id: rij.id, tekst: rij.tekst, bron: rij.bron, bijschrift: rij.bijschrift?.[plek] || '' });
        if (plaatsing[plek]!.stand === 'geplaatst') geplaatst++;
      }
      const standen = PLEKKEN.map((p) => plaatsing[p]?.stand);
      const aantalGoed = standen.filter((s) => s === 'geplaatst').length;
      const status =
        aantalGoed === PLEKKEN.length ? 'geplaatst' : standen.includes('mislukt') ? 'mislukt' : aantalGoed > 0 ? 'deels_geplaatst' : 'goedgekeurd';
      const { error: opslagFout } = await service.from('social_berichten').update({ plaatsing, status }).eq('id', rij.id);
      if (opslagFout) console.error('Socials: stand bewaren mislukt:', opslagFout.message);
    }
    return NextResponse.json({ ok: true, geplaatst });
  } catch (fout) {
    console.error('Socials plaatsen mislukt:', fout);
    return NextResponse.json({ fout: 'Plaatsen mislukt' }, { status: 500 });
  }
}
