import { useCallback, useEffect, useRef, useState } from "react";

export const MAX_FILES = 10;
export const MAX_IMAGE_MB = 10;
export const MAX_VIDEO_MB = 100;

const getMediaType = (file) => {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  return null;
};

const getFileKey = (file) => `${file.name}-${file.size}-${file.lastModified}`;

export function useMediaUpload() {
  const [mediaItems, setMediaItems] = useState([]);
  const [mediaError, setMediaError] = useState("");
  // The ref always holds the latest list, so object URLs are created
  // and revoked exactly once (never inside a state updater).
  const itemsRef = useRef([]);

  const commit = useCallback((items) => {
    itemsRef.current = items;
    setMediaItems(items);
  }, []);

  const addFiles = useCallback(
    (fileList) => {
      const next = [...itemsRef.current];
      const errors = [];

      for (const file of Array.from(fileList ?? [])) {
        const type = getMediaType(file);
        const limitMb = type === "video" ? MAX_VIDEO_MB : MAX_IMAGE_MB;
        const key = getFileKey(file);

        if (!type) {
          errors.push(`${file.name} is not an image or video`);
        } else if (file.size > limitMb * 1024 * 1024) {
          errors.push(`${file.name} is larger than ${limitMb} MB`);
        } else if (next.some((item) => item.key === key)) {
          continue;
        } else if (next.length >= MAX_FILES) {
          errors.push(`You can add up to ${MAX_FILES} files`);
          break;
        } else {
          next.push({
            id: crypto.randomUUID(),
            key,
            type,
            file,
            url: URL.createObjectURL(file),
          });
        }
      }

      commit(next);
      setMediaError(errors.join(". "));
    },
    [commit],
  );

  const removeMedia = useCallback(
    (id) => {
      const target = itemsRef.current.find((item) => item.id === id);
      if (!target) return;
      URL.revokeObjectURL(target.url);
      commit(itemsRef.current.filter((item) => item.id !== id));
      setMediaError("");
    },
    [commit],
  );

  // Call after publishing: the post now uses these URLs, so don't revoke them.
  const releaseMedia = useCallback(() => commit([]), [commit]);

  const clearMediaError = useCallback(() => setMediaError(""), []);

  // Free the URLs of any unpublished files when the composer closes.
  useEffect(
    () => () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.url));
    },
    [],
  );

  return {
    mediaItems,
    mediaError,
    addFiles,
    removeMedia,
    releaseMedia,
    clearMediaError,
  };
}
