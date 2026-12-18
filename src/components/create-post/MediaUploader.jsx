import { useRef, useState } from "react";
import { Files, Plus, Smartphone, Trash, Upload } from "lucide-react";
import * as S from "./MediaUploader.styles";
import { MAX_FILES } from "../../hooks/create-post/useMediaUpload";

export default function MediaUploader({
  mediaItems,
  errorMessage,
  onAddFiles,
  onRemove,
  onOpenPicker,
}) {
  const inputRef = useRef(null);
  const [isDragging, setDragging] = useState(false);

  const count = mediaItems.length;

  function openPicker() {
    onOpenPicker();
    inputRef.current?.click();
  }
  function handleInputChange(e) {
    onAddFiles(e.target.files);
    e.target.value = "";
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragging(true);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    onAddFiles(e.target.files);
  }

  return (
    <S.Wrapper>
      {errorMessage ? (
        <S.Status role="alert" $isError>
          {errorMessage}
        </S.Status>
      ) : count ? (
        <S.Status>
          <Smartphone size={12} />
          {count} of {MAX_FILES} files loaded
        </S.Status>
      ) : (
        <S.Title> Select photos or videos </S.Title>
      )}
      <S.DropZone
        type="button"
        $isActive={isDragging || count > 0}
        onClick={openPicker}
        onDragOver={handleDragOver}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <S.IconBadge> {count ? <Plus /> : <Upload />} </S.IconBadge>
        <S.Heading>Choose from phone or PC</S.Heading>
        <S.Hint>Click to browse, or drag and drop files here</S.Hint>
        <S.BrowseLabel>
          <Files size={15} />
          {count ? "Add more" : "Browse files"}
        </S.BrowseLabel>
      </S.DropZone>
      <input
        type="file"
        accept="image/*,video/*"
        multiple
        hidden
        ref={inputRef}
        onChange={handleInputChange}
      />

      {count > 0 && (
        <S.PreviewGrid>
          {mediaItems.map((item) => (
            <S.PreviewItem key={item.id} $isSingle={count === 1}>
              {item.type === "video" ? (
                <video src={item.url} controls playsInline preload="metadata" />
              ) : (
                <img src={item.url} alt={item.file.name} />
              )}
              <S.RemoveButton
                type="button"
                aria-label={`Remove ${item.file.name}`}
                onClick={() => onRemove(item.id)}
              >
                <Trash size={16} />
              </S.RemoveButton>
            </S.PreviewItem>
          ))}
        </S.PreviewGrid>
      )}
    </S.Wrapper>
  );
}
