// Photo posts ("moments"): public photos with a caption, tagged to a country/town, with likes.

import { supabase } from './supabase';
import type { PublicProfile } from './social';
import { t } from '../i18n';

export interface Post {
  id: string;
  author_id: string;
  image_url: string;
  caption: string | null;
  country_id: string;
  zone_id: string | null;
  created_at: string;
  author: PublicProfile | null;
  likes: number;
  liked: boolean;
}

interface Row extends Omit<Post, 'likes' | 'liked'> {
  post_likes: { user_id: string }[];
}

const SELECT = 'id,author_id,image_url,caption,country_id,zone_id,created_at,author:profiles!posts_author_id_fkey(id,display_name,avatar_url,username),post_likes(user_id)';

function toPost(r: Row, me: string | null): Post {
  const likes = r.post_likes ?? [];
  return { ...r, likes: likes.length, liked: Boolean(me && likes.some((l) => l.user_id === me)) };
}

export async function fetchPosts(opts: { me: string | null; author?: string; before?: string; limit?: number }): Promise<Post[]> {
  if (!supabase) return [];
  let q = supabase.from('posts').select(SELECT).order('created_at', { ascending: false }).limit(opts.limit ?? 24);
  if (opts.author) q = q.eq('author_id', opts.author);
  if (opts.before) q = q.lt('created_at', opts.before);
  const { data, error } = await q;
  if (error) throw new Error(t('Could not load photos.'));
  return ((data ?? []) as unknown as Row[]).map((r) => toPost(r, opts.me));
}

/** Resize to at most 1280px on the long side and save as WebP (or JPEG), so uploads are quick on mobile data. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(t('Could not read that photo.'));
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const webp = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/webp', 0.85));
  if (webp && webp.type === 'image/webp') return webp;
  const jpg = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.85));
  if (!jpg) throw new Error(t('Could not read that photo.'));
  return jpg;
}

export async function createPost(me: string, file: File, caption: string, zoneId: string | null): Promise<void> {
  if (!supabase) throw new Error(t('Photos are not available right now.'));
  if (!file.type.startsWith('image/')) throw new Error(t('Please choose a photo.'));
  let blob: Blob;
  try {
    blob = await shrink(file);
  } catch {
    throw new Error(t('Could not read that photo. Try a JPG or PNG.'));
  }
  const path = `${me}/${Date.now()}.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`;
  const bucket = supabase.storage.from('posts');
  const { error } = await bucket.upload(path, blob, { contentType: blob.type, cacheControl: '31536000' });
  if (error) throw new Error(t('Could not upload your photo. Please try again.'));
  const image_url = bucket.getPublicUrl(path).data.publicUrl;
  const { error: e2 } = await supabase.from('posts').insert({ image_url, caption: caption.trim().slice(0, 500) || null, country_id: 'thailand', zone_id: zoneId });
  if (e2) {
    await bucket.remove([path]);
    throw new Error(t('Could not post your photo. Please try again.'));
  }
}

export async function deletePost(p: Post) {
  if (!supabase) return;
  const { error } = await supabase.from('posts').delete().eq('id', p.id);
  if (error) throw new Error(t('Could not delete the photo.'));
  const marker = '/object/public/posts/';
  const i = p.image_url.indexOf(marker);
  if (i >= 0) await supabase.storage.from('posts').remove([p.image_url.slice(i + marker.length)]);
}

export async function setLike(postId: string, like: boolean, me: string) {
  if (!supabase) return;
  const { error } = like
    ? await supabase.from('post_likes').insert({ post_id: postId })
    : await supabase.from('post_likes').delete().eq('post_id', postId).eq('user_id', me);
  if (error && !/duplicate/i.test(error.message)) throw new Error(t('Could not update the like.'));
}
