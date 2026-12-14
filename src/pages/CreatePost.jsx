import { X } from "lucide-react";
import { vibeTags, POST_TYPES } from "../data/createPost";
import { useComposer } from "../hooks/create-post/useComposer";
import MediaUploader from "../components/create-post/MediaUploader";
import * as S from "../components/create-post/CreatePostModal.styles";

export default function CreatePost() {
  const composer = useComposer();
  const activeType = POST_TYPES.find((type) => type.id === composer.postType);

  function handleSubmit(event) {
    event.preventDefault();
    composer.publish();
  }

  return (
    <S.Overlay
      // Stops the browser from opening a file dropped outside the drop zone.
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => event.preventDefault()}
    >
      <S.Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="composer-title"
      >
        <S.Header>
          <S.Title id="composer-title">
            Create New <span>{activeType.title}</span>
          </S.Title>
          <S.CloseButton
            type="button"
            aria-label="Close"
            onClick={composer.close}
          >
            <X />
          </S.CloseButton>
        </S.Header>

        <S.Tabs>
          {POST_TYPES.map((type) => (
            <S.Tab
              key={type.id}
              type="button"
              $isActive={type.id === composer.postType}
              onClick={() => composer.changePostType(type.id)}
            >
              {type.tab}
            </S.Tab>
          ))}
        </S.Tabs>

        <S.Form onSubmit={handleSubmit}>
          <MediaUploader
            mediaItems={composer.mediaItems}
            errorMessage={composer.errorMessage}
            onAddFiles={composer.addFiles}
            onRemove={composer.removeMedia}
            onOpenPicker={composer.clearMediaError}
          />

          <S.Label htmlFor="location">Location</S.Label>
          <S.LocationInput
            id="location"
            name="location"
            type="text"
            placeholder="Tokyo, Japan"
            value={composer.fields.location}
            onChange={composer.updateField}
          />

          <S.Label htmlFor="caption">
            Caption{composer.isStory && " (optional)"}
          </S.Label>
          <S.CaptionInput
            id="caption"
            name="caption"
            placeholder="What is your vibe today? Express your mood..."
            value={composer.fields.caption}
            onChange={composer.updateField}
          />

          <S.TagList>
            <S.TagListTitle>Trending Vibe Tags</S.TagListTitle>
            {vibeTags.map((tag) => (
              <S.Tag
                key={tag}
                type="button"
                aria-pressed={composer.selectedTags.includes(tag)}
                onClick={() => composer.toggleTag(tag)}
              >
                + {tag}
              </S.Tag>
            ))}
          </S.TagList>

          <S.SubmitButton type="submit">{activeType.action}</S.SubmitButton>
          {composer.errorMessage && (
            <S.FormError>{composer.errorMessage}</S.FormError>
          )}
        </S.Form>
      </S.Dialog>
    </S.Overlay>
  );
}
