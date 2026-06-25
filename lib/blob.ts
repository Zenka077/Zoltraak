import { put, del } from '@vercel/blob';

/**
 * Upload file to Vercel Blob
 */
export async function uploadBlob(
  file: Blob,
  filename: string,
  folder?: string
): Promise<string> {
  const pathname = folder ? `${folder}/${filename}` : filename;

  const blob = await put(pathname, file, {
    access: 'public',
  });

  return blob.url;
}

/**
 * Delete file from Vercel Blob
 */
export async function deleteBlob(url: string): Promise<void> {
  await del(url);
}

/**
 * Extract filename from Blob URL
 */
export function getBlobPathname(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.replace(/^\//, '');
  } catch {
    return url;
  }
}
