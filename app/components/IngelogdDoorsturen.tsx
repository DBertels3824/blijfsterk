'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

// Staat op de startpagina. De site is open: een bezoeker blijft gewoon op de
// startpagina. Alleen een ingelogde partner (trainer of sportschool) sturen we
// door naar het eigen dashboard. Dat is vooral handig vlak na het bevestigen van
// het e-mailadres: die link komt op de startpagina uit.
//
// Tot de open site (30 december 2026) ging hier elke ingelogde gebruiker naar
// /dashboard. Dat dashboard bestaat nog, maar staat op de achtergrond.
const PARTNER_DASHBOARD: Record<string, string> = {
  trainer: '/trainer-dashboard',
  sportschool: '/sportschool-dashboard',
};

export default function IngelogdDoorsturen() {
  const router = useRouter();

  useEffect(() => {
    let actief = true;

    const controleer = async (userId?: string | null) => {
      if (!actief || !userId) return;
      const { data } = await supabase.from('profiles').select('rol').eq('id', userId).single();
      const doel = PARTNER_DASHBOARD[data?.rol ?? ''];
      if (actief && doel) router.replace(doel);
    };

    supabase.auth.getUser().then(({ data }) => controleer(data.user?.id));

    // Na het klikken op de bevestigingslink zit de sessie in de URL; die wordt pas
    // even later verwerkt. Daarom ook luisteren naar het inloggen zelf.
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      controleer(session?.user?.id);
    });

    return () => {
      actief = false;
      listener.subscription.unsubscribe();
    };
  }, [router]);

  return null;
}
