import { useRef, useState } from "react";
import { Files, Plus, Smartphone, Trash, Upload } from "lucide-react";
import * as S from "./MediaUploader.styles";

export default function MediaUploader() {
  return (
    <S.Wrapper>
      <S.DropZone type="button">
        <S.IconBadge>
          <Upload />
        </S.IconBadge>
        <S.Heading>Choose from phone or PC</S.Heading>
        <S.Hint>Click to browse, or drag and drop files here</S.Hint>
        <S.BrowseLabel>
          <Files size={15} />
          Browse files
        </S.BrowseLabel>
      </S.DropZone>
      <input type="file" accept="image/*,video/*" multiple hidden />
    </S.Wrapper>
  );
}
