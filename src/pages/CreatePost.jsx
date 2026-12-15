import { X } from "lucide-react";
import { vibeTags, POST_TYPES } from "../data/createPost";
import MediaUploader from "../components/create-post/MediaUploader";
import * as S from "../components/create-post/CreatePostModal.styles";

export default function CreatePostModal() {
  return (
    <S.Overlay>
      <S.Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="composer-title"
      >
        <S.Header>
          <S.Title id="composer-title">
            Create New <span></span>
          </S.Title>
          <S.CloseButton type="button" aria-label="Close">
            <X />
          </S.CloseButton>
        </S.Header>
        <S.Tabs>
          {POST_TYPES.map((type) => (
            <S.Tab key={type.id} type="button">
              {type.tab}
            </S.Tab>
          ))}
        </S.Tabs>
        <S.Form>
          <MediaUploader />
          <S.Label htmlFor="location">Location</S.Label>
          <S.LocationInput
            id="location"
            name="location"
            type="text"
            placeholder="Tokyo, Japan"
          />
          <S.Label htmlFor="caption">Caption</S.Label>
          <S.CaptionInput
            id="caption"
            name="caption"
            placeholder="What is your vibe today? Express your mood..."
          />
          <S.TagList>
            <S.TagListTitle>Trending Vibe Tags</S.TagListTitle>
            {vibeTags.map((tag) => (
              <S.Tag key={tag} type="button">
                + {tag}
              </S.Tag>
            ))}
          </S.TagList>
          <S.SubmitButton type="submit">publish</S.SubmitButton>
        </S.Form>
      </S.Dialog>
    </S.Overlay>
  );
}
