export const validateSignupForm = ({ email, name, password }) => {
  if (!name.trim()) return "Name is required.";
  if (!email.trim()) return "A valid email is required.";
  if (!password.trim()) return "Please enter a valid password.";
  return null;
};

export const loginValidation = function ({ email, password }) {
  if (!email.trim().toLowerCase()) return "Please provide a valid email.";
  if (!password.trim()) return "Please provide a valid password.";
};
