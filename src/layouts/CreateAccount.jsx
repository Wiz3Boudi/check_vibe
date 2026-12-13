import styled from "styled-components";
import Logo from "../components/Logo";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaFacebook } from "react-icons/fa6";
import { Mail, Lock, EyeOff, Eye } from "lucide-react";
import ErrorsModal from "../components/ErrorsModal";
import { useSignup } from "../hooks/useCreateAccount";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/Auth";

export default function CreateAccount() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  const [showPassword, setShowPassword] = useState(false);
  const { formValues, isLoading, error, handleFormInput, handelFormSubmit } =
    useSignup();

  const togglePassword = () => setShowPassword((prev) => !prev);

  useEffect(() => {
    if (user) {
      navigate(from ?? "/feeds", { replace: true });
    }
  }, []);

  return (
    <main>
      <PageLayout>
        <Header className="header">
          <Logo width="80px" height="80px" />
          <h1>VibeCheck</h1>
          <p>Create an account to sync your vibe.</p>
        </Header>

        <p className="method-hint">Choose the method you prefer</p>

        <SocialButtons className="social">
          <button type="button">
            <img src="/images/google.png" alt="" />
            Continue with Google
          </button>
          <button type="button">
            <FaFacebook size={25} />
            Continue with Facebook
          </button>
        </SocialButtons>

        <p className="divider">Or</p>

        <Form onSubmit={handelFormSubmit} className="form">
          {error && (
            <ErrorsModal>
              <ErrorMessage role="alert">{error}</ErrorMessage>
            </ErrorsModal>
          )}

          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            className="name-input"
            placeholder="OfficialUsername.example"
            autoComplete="username"
            value={formValues.name}
            onChange={handleFormInput}
          />

          <label htmlFor="email">Email</label>
          <InputWrapper>
            <input
              type="email"
              id="email"
              placeholder="hello@vibecheck.com"
              autoComplete="email"
              value={formValues.email}
              onChange={handleFormInput}
            />
            <InputIcon>
              <Mail size={22} />
            </InputIcon>
          </InputWrapper>

          <label htmlFor="password">Password</label>
          <InputWrapper>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="••••••••"
              autoComplete="new-password"
              value={formValues.password}
              onChange={handleFormInput}
            />
            <InputIcon>
              <Lock size={20} />
            </InputIcon>
            <PasswordToggle
              type="button"
              onClick={togglePassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </PasswordToggle>
          </InputWrapper>

          <Link to="/forget-password" className="forgot-password">
            Forgot password?
          </Link>

          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading ? "Registering..." : "Register"}
          </SubmitButton>

          <p>
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </Form>
      </PageLayout>
    </main>
  );
}

const PageLayout = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 0;
  margin: 1rem;
  border-radius: 20px;
  background-color: var(--background);

  a {
    color: var(--on-primary-fixed-variant);
    &:hover {
      text-decoration: underline;
    }
  }

  .header {
    grid-area: header;
  }
  .method-hint {
    display: none;
    grid-area: hint;
    margin-top: 20px;
    text-align: center;
  }
  .social {
    grid-area: social;
  }
  .divider {
    grid-area: divider;
    text-align: center;
  }
  .form {
    grid-area: form;
  }

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "header hint"
      "header social"
      "header divider"
      "header form";

    .method-hint {
      display: block;
    }
  }
`;

const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin: 1rem;
  border-radius: 20px;
  background-color: var(--background);

  h1 {
    color: #5516be;
    font-size: 48px;
    line-height: 56px;
    letter-spacing: -0.02em;
    font-weight: 800;
  }
`;

const SocialButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 90%;

  button {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    padding: 0.9rem 0;
    border-radius: 20px;
    font-size: 1.1rem;
    cursor: pointer;
    border: 2px solid var(--input-border-color);
  }
  button:first-child img {
    width: 50px;
  }
  button:last-child {
    background-color: #1e60f0;
    color: white;
    border: none;
  }
  button:last-child svg {
    margin-bottom: 2px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 90%;
  position: relative;

  label {
    align-self: start;
    color: var(--text-muted);
  }
  input {
    width: 100%;
    height: 50px;
    box-sizing: border-box;
    padding: 0 20px 0 40px;
    font-size: 1.2rem;
    color: var(--text-secondary-color);
    background-color: var(--input-background);
    border: 2px solid var(--input-border-color);
    border-radius: 20px;
    outline: none;

    &:focus {
      border-color: var(--primary);
    }
  }
  .name-input {
    padding: 0 10px;
  }
  #password {
    padding-right: 44px;
  }
  .forgot-password {
    align-self: flex-end;
  }
`;

const InputWrapper = styled.div`
  width: 100%;
  position: relative;
`;

const InputIcon = styled.span`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  color: var(--text-muted);
  pointer-events: none;
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
  background-color: #6d3bd7;
  border: none;
  border-radius: 20px;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.p`
  color: #d61313e3;
`;
