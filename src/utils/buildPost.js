export const buildPost = ({ mediaItem, fields, tags }) => {
  return {
    id: crypto.randomUUID(),
    media: mediaItem.map(({ id, type, url, file }) => ({
      id,
      type,
      url,
      file,
    })),
    caption: fields?.caption.trim(),
    location: fields?.location.trim(),
    tags,
    createdAt: Date.now(),
  };
};
