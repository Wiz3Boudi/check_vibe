import { X } from "lucide-react";
import { vibeTags, POST_TYPES } from "../data/createPost";
import MediaUploader from "../components/create-post/MediaUploader";
import { useComposer } from "../hooks/create-post/useComposer";
import * as S from "../components/create-post/CreatePostModal.styles";
import { AuthDialogOverlay } from "../components/UI/AuthDialogOverlay";

export default function CreatePostModal() {
  const composer = useComposer();
  const activeType = POST_TYPES.find((type) => type.id === composer.postType);

  function handleSubmit(e) {
    e.preventDefault();
    composer.publish();
  }

  return (
    <S.Overlay
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => e.preventDefault()}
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
          {composer.isToastOpen && (
            <AuthDialogOverlay
              handleClose={composer.toggleToast}
              url="login"
              text="Log in to post"
            />
          )}
          <MediaUploader
            mediaItems={composer.mediaItem}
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
          <S.Label htmlFor="caption">Caption</S.Label>
          <S.CaptionInput
            id="caption"
            name="caption"
            placeholder="What is your vibe today? Express your mood..."
            value={composer.fields.caption}
            onChange={composer.updateField}
          />
          {activeType.id === "feed" && (
            <S.TagList>
              <S.TagListTitle>Trending Vibe Tags</S.TagListTitle>
              {vibeTags.map((tag) => (
                <S.Tag
                  key={tag}
                  type="button"
                  aria-pressed={composer.selectedTag.includes(tag)}
                  onClick={() => composer.toggleTag(tag)}
                >
                  + {tag}
                </S.Tag>
              ))}
            </S.TagList>
          )}
          <S.SubmitButton
            type="submit"
            disabled={composer.isToastOpen || composer.isLoading}
          >
            {composer.isLoading ? "Posting..." : activeType.action}
          </S.SubmitButton>
          {composer.errorMessage && (
            <S.FormError>
              {composer.errorMessage || composer.submitSuccess}
            </S.FormError>
          )}
        </S.Form>
      </S.Dialog>
    </S.Overlay>
  );
}
