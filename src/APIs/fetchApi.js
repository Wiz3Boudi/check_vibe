import { ApiError } from "../utils/apiError";
// const baseURL = import.meta.env.local.BASE_URL;
const baseURL = "http://localhost:3000";
export const fetchAPI = async ({
  method = "GET",
  url,
  body,
  headers = {},
  credentials = "include",
}) => {
  console.clear();
  const options = {
    credentials,
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (body !== undefined && method != "GET" && method != "HEAD") {
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${baseURL}/${url}`, options);
  } catch (error) {
    console.error(error);
    if (error.name === "AbortError") throw error;
    throw new ApiError("Network error. Check your connection.", 0, null);
  }

  let data = null;
  const text = await response.text();

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {}
  }
  if (!response.ok) {
    throw new ApiError(
      data.message || "Something went wrong.",
      response.status,
      data,
    );
  }
  return await data;
};
