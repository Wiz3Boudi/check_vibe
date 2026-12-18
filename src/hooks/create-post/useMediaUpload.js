import { useState, useCallback, useEffect, useRef } from "react";

export const MAX_FILES = 10;
export const MAX_IMAGE_MB = 10;
export const MAX_VIDEO_MB = 100;

function getMediaType(file) {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  return null;
}

const getFileKey = (file) => `${file.name}-${file.size}-${file.lastModified}`;
console.log("this is form mediaUploader : fetMediaKey", getFileKey);

export function useMediaUpload() {
  const [mediaItems, setMediaItems] = useState([]);
  const [mediaError, setMediaError] = useState("");

  const itemsRef = useRef([]);

  const commit = useCallback((items) => {
    console.log("this is commit ", items);
    itemsRef.current = items;
    setMediaItems(items);
  }, []);

  const addFiles = useCallback(
    (fileList) => {
      console.log("this is form addFiles", fileList);
      const next = [...itemsRef.current];
      const errors = [];

      for (const file of Array.from(fileList ?? [])) {
        const type = getMediaType(file);
        const limitMB = type === "video" ? MAX_VIDEO_MB : MAX_IMAGE_MB;
        const key = getFileKey(file);

        if (!type) {
          errors.push(`${file.name} is not an image or video.`);
        } else if (file.size > limitMB * 1024 * 1024) {
          errors.push(`${file.name} is larger than ${limitMB} MB`);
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
      const target = itemsRef.current?.find((x) => x.id === id);
      if (!target) return;
      URL.revokeObjectURL(target.url);
      commit(itemsRef.current?.filter((x) => x.id !== id));
      setMediaError("");
    },
    [commit],
  );

  const releaseMedia = useCallback(() => commit([]), [commit]);

  const clearMediaError = useCallback(() => setMediaError(""), []);

  useEffect(
    () => () => {
      itemsRef.current.forEach((x) => URL.revokeObjectURL(x.url));
    },
    [],
  );

  return {
    mediaError,
    mediaItems,
    addFiles,
    removeMedia,
    releaseMedia,
    clearMediaError,
  };
}
