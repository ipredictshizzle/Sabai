// Sign-in with Supabase Auth: email link or Google. Sessions are kept by supabase-js
// in the browser and picked up automatically when a sign-in link brings you back.

import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';
import { t } from '../i18n';

export interface Profile {
  id: string;
  display_name: string;
  avatar_url: string | null;
}

/** Where sign-in links and Google send people back to (the app's own address). */
function returnUrl() {
  return `${window.location.origin}${import.meta.env.BASE_URL}`;
}

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!supabase);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, ready };
}

export function useProfile(userId: string | undefined) {
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => {
    if (!supabase || !userId) {
      setProfile(null);
      return;
    }
    let cancelled = false;
    supabase
      .from('profiles')
      .select('id,display_name,avatar_url')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => !cancelled && setProfile(data as Profile | null));
    return () => {
      cancelled = true;
    };
  }, [userId]);
  return [profile, setProfile] as const;
}

/** Which sign-in methods are switched on in Supabase (Google needs setting up there first). */
export async function getAuthProviders(): Promise<{ email: boolean; google: boolean }> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (!url || !key) return { email: false, google: false };
  try {
    const res = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    const d = (await res.json()) as { external?: Record<string, boolean> };
    return { email: Boolean(d.external?.email), google: Boolean(d.external?.google) };
  } catch {
    return { email: true, google: false };
  }
}

export async function sendEmailLink(email: string) {
  if (!supabase) throw new Error(t('Sign-in is not available right now.'));
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: returnUrl() } });
  if (error) {
    if (/rate limit/i.test(error.message)) throw new Error(t('Too many sign-in emails just now. Please try again in a few minutes.'));
    throw new Error(error.message);
  }
}

export async function signInWithGoogle() {
  if (!supabase) throw new Error(t('Sign-in is not available right now.'));
  const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: returnUrl() } });
  if (error) throw new Error(error.message);
}

export async function signOut() {
  await supabase?.auth.signOut();
}

export async function updateDisplayName(userId: string, displayName: string) {
  if (!supabase) return;
  const { error } = await supabase.from('profiles').update({ display_name: displayName }).eq('id', userId);
  if (error) throw new Error(t('Could not save your name. Please try again.'));
}
