import * as S from "./styles/authDialogOverlay.styles";
import { X } from "lucide-react";

export function AuthDialogOverlay({ handleClose }) {
  return (
    <S.AuthDialogOverlay
      onClick={(e) => e.target === e.currentTarget && handleClose}
      onKeyDown={(e) => e.key === "Escape" && handleClose}
    >
      <S.AuthDialogCard
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="auth-dialog-message"
      >
        <S.AuthDialogClose
          type="button"
          aria-label="Close"
          onClick={handleClose}
        >
          <X size={20} />
        </S.AuthDialogClose>
        <S.AuthDialogMessage id="auth-dialog-message">
          You need to log in to post.
        </S.AuthDialogMessage>
        <S.AuthDialogLink to="/login" autoFocus>
          Log in
        </S.AuthDialogLink>
      </S.AuthDialogCard>
    </S.AuthDialogOverlay>
  );
}
