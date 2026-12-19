const TOKEN_KEY = "token";
const USER_NAME = "username";

export function saveLogin(token, username) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_NAME, username)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUsername() {
  return localStorage.getItem(USER_NAME)
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_NAME);
}

export function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

export function checkTokenValidity(response, navigate) {
  if (response.status === 401) {
    logout();
    navigate("/login");
    return false;
  }

  return true;
}