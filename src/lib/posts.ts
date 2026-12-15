// Posts: text and/or a photo, public or followers-only, tagged to a town, with likes and comments.

import { supabase } from './supabase';
import type { PublicProfile } from './social';
import { t } from '../i18n';

export interface Post {
  id: string;
  author_id: string;
  image_url: string | null;
  caption: string | null;
  country_id: string | null;
  visibility: 'public' | 'followers';
  zone_id: string | null;
  created_at: string;
  author: PublicProfile | null;
  likes: number;
  liked: boolean;
  comments: number;
}

export interface Comment {
  id: number;
  post_id: string;
  author_id: string;
  body: string;
  created_at: string;
  author: PublicProfile | null;
}

interface Row extends Omit<Post, 'likes' | 'liked' | 'comments'> {
  post_likes: { user_id: string }[];
  post_comments: { count: number }[];
}

const SELECT =
  'id,author_id,image_url,caption,country_id,zone_id,visibility,created_at,author:profiles!posts_author_id_fkey(id,display_name,avatar_url,username),post_likes(user_id),post_comments(count)';

function toPost(r: Row, me: string | null): Post {
  const likes = r.post_likes ?? [];
  const { post_likes: _l, post_comments: c, ...rest } = r;
  void _l;
  return { ...rest, likes: likes.length, liked: Boolean(me && likes.some((l) => l.user_id === me)), comments: c?.[0]?.count ?? 0 };
}

export async function fetchPosts(opts: { me: string | null; author?: string; authors?: string[]; before?: string; limit?: number }): Promise<Post[]> {
  if (!supabase) return [];
  if (opts.authors && opts.authors.length === 0) return [];
  let q = supabase.from('posts').select(SELECT).order('created_at', { ascending: false }).limit(opts.limit ?? 24);
  if (opts.author) q = q.eq('author_id', opts.author);
  if (opts.authors) q = q.in('author_id', opts.authors.slice(0, 300));
  if (opts.before) q = q.lt('created_at', opts.before);
  const { data, error } = await q;
  if (error) throw new Error(t('Could not load posts.'));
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

export async function createPost(
  me: string,
  opts: { file: File | null; caption: string; zoneId: string | null; countryId: string | null; visibility: 'public' | 'followers' },
): Promise<void> {
  if (!supabase) throw new Error(t('Posting is not available right now.'));
  const caption = opts.caption.trim().slice(0, 500);
  const row = { caption: caption || null, zone_id: opts.zoneId, country_id: opts.countryId, visibility: opts.visibility };
  if (!opts.file) {
    if (!caption) throw new Error(t('Write something or add a photo.'));
    const { error } = await supabase.from('posts').insert({ ...row, image_url: null });
    if (error) throw new Error(t('Could not post. Please try again.'));
    return;
  }
  const file = opts.file;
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
  const { error: e2 } = await supabase.from('posts').insert({ ...row, image_url });
  if (e2) {
    await bucket.remove([path]);
    throw new Error(t('Could not post your photo. Please try again.'));
  }
}

export async function deletePost(p: Post) {
  if (!supabase) return;
  const { error } = await supabase.from('posts').delete().eq('id', p.id);
  if (error) throw new Error(t('Could not delete the post.'));
  if (!p.image_url) return;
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

const CSELECT = 'id,post_id,author_id,body,created_at,author:profiles!post_comments_author_id_fkey(id,display_name,avatar_url,username)';

export async function fetchComments(postId: string): Promise<Comment[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('post_comments').select(CSELECT).eq('post_id', postId).order('id').limit(200);
  if (error) throw new Error(t('Could not load comments.'));
  return (data ?? []) as unknown as Comment[];
}

export async function addComment(postId: string, body: string): Promise<Comment> {
  if (!supabase) throw new Error(t('Comments are not available right now.'));
  const { data, error } = await supabase.from('post_comments').insert({ post_id: postId, body: body.trim().slice(0, 500) }).select(CSELECT).single();
  if (error) throw new Error(t('Could not send your comment.'));
  return data as unknown as Comment;
}

export async function deleteComment(id: number) {
  if (!supabase) return;
  const { error } = await supabase.from('post_comments').delete().eq('id', id);
  if (error) throw new Error(t('Could not delete the comment.'));
}
