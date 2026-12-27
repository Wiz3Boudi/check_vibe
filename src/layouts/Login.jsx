import { useState } from "react";
import styled from "styled-components";
import Logo from "../components/Logo";
import { Link } from "react-router-dom";
import google from "/images/google.png";
import { FaFacebook } from "react-icons/fa6";
import { Mail, LockIcon, EyeOff, Eye } from "lucide-react";
import ErrorModal from "../components/ErrorsModal";
import { useLogin } from "../hooks/useLogin";
import { useAuth } from "../contexts/Auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const { formValues, isLoading, error, handleFormSubmit, handleInputChange } =
    useLogin();

  const isFormIncomplete =
    !formValues.email.trim() || !formValues.password.trim();

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  if (user) {
    navigate("/feeds", { replace: true });
  }

  return (
    <Page>
      <LoginCard>
        <Brand>
          <Logo width="80px" height="80px" />
          <BrandName>VibeCheck</BrandName>
          <p>Sign in to sync your vibe.</p>
        </Brand>

        <MethodHint>Choose the login method you prefer</MethodHint>

        <SocialButtons>
          <SocialButton type="button">
            <GoogleIcon src={google} alt="" />
            Continue with Google
          </SocialButton>
          <FacebookButton type="button">
            <FaFacebook size={25} />
            Continue with Facebook
          </FacebookButton>
        </SocialButtons>

        <Divider>Or</Divider>

        <LoginForm onSubmit={handleFormSubmit}>
          <Label htmlFor="email">Email</Label>
          <InputWrapper>
            <LeftIcon>
              <Mail size={22} />
            </LeftIcon>
            <Input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="hello@vibecheck.com"
              value={formValues.email}
              onChange={handleInputChange}
              required
            />
          </InputWrapper>

          <Label htmlFor="password">Password</Label>
          <InputWrapper>
            <LeftIcon>
              <LockIcon size={20} />
            </LeftIcon>
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={formValues.password}
              onChange={handleInputChange}
              required
            />
            <PasswordToggle
              type="button"
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </PasswordToggle>
          </InputWrapper>

          <ForgotPasswordLink to="/forgot-password">
            Forgot password?
          </ForgotPasswordLink>

          <SubmitButton type="submit" disabled={isFormIncomplete || isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </SubmitButton>

          <p>
            Don't have an account? <TextLink to="/sing-up">Register</TextLink>
          </p>

          {error && (
            <ErrorModal>
              <ErrorMessage>{error}</ErrorMessage>
            </ErrorModal>
          )}
        </LoginForm>
      </LoginCard>
    </Page>
  );
}

/* ---------- Layout ---------- */

const Page = styled.main``;

const LoginCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin: 1rem;
  padding: 1rem 1rem 2rem;
  border-radius: 20px;
  background-color: var(--background);

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "brand hint"
      "brand social"
      "brand divider"
      "brand form";
    justify-items: center;
  }
`;

/* ---------- Header ---------- */

const Brand = styled.header`
  grid-area: brand;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const BrandName = styled.h1`
  color: #5516be;
  font-size: 48px;
  font-weight: 800;
  line-height: 56px;
  letter-spacing: -0.02em;
`;

/* ---------- Social login ---------- */

const MethodHint = styled.p`
  display: none;

  @media (min-width: 768px) {
    display: block;
    grid-area: hint;
    margin-top: 20px;
    text-align: center;
  }
`;

const SocialButtons = styled.div`
  grid-area: social;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 90%;
`;

const SocialButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
  padding: 0.9rem 0;
  border: 2px solid var(--input-border-color);
  border-radius: 20px;
  font-size: 1.1rem;
  cursor: pointer;
`;

const FacebookButton = styled(SocialButton)`
  border: none;
  background-color: #1e60f0;
  color: white;
`;

const GoogleIcon = styled.img`
  width: 50px;
`;

const Divider = styled.p`
  grid-area: divider;
  text-align: center;
`;

/* ---------- Form ---------- */

const LoginForm = styled.form`
  grid-area: form;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 90%;
  position: relative;
`;

const Label = styled.label`
  align-self: flex-start;
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const Input = styled.input`
  box-sizing: border-box;
  width: 100%;
  height: 50px;
  padding: 0 44px;
  border: 2px solid var(--input-border-color);
  border-radius: 20px;
  background-color: var(--input-background);
  color: var(--text-secondary-color);
  font-size: 1.2rem;
  outline: none;

  &:focus {
    border-color: var(--primary);
  }
`;

const inputAdornment = `
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
`;

const LeftIcon = styled.span`
  ${inputAdornment}
  left: 14px;
  pointer-events: none;
`;

const PasswordToggle = styled.button`
  ${inputAdornment}
  right: 14px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
`;

const TextLink = styled(Link)`
  color: var(--on-primary-fixed-variant);

  &:hover {
    text-decoration: underline;
  }
`;

const ForgotPasswordLink = styled(TextLink)`
  align-self: flex-end;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 20px;
  background-color: #6d3bd7;
  color: white;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 1s ease;

  &:hover:not(:disabled) {
    background-color: #9468f3;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.p`
  color: red;
`;
