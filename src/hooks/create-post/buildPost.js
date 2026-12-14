// Shape shared by feed posts and stories.
export function buildPost({ mediaItems, fields, tags }) {
  return {
    id: crypto.randomUUID(),
    media: mediaItems.map(({ id, type, url, file }) => ({ id, type, url, file })),
    caption: fields.caption.trim(),
    location: fields.location.trim(),
    tags,
    createdAt: Date.now(),
  };
}
