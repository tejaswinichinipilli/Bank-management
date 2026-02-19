export const loginUser = async (username, password) => {
  const res = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  return res.text();
};

export const registerUser = async (username, password) => {
  const res = await fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  return res.text();
};

export const saveUser = (username) => {
  localStorage.setItem("user", username);
};

export const logoutUser = () => {
  localStorage.removeItem("user");
};

export const isLoggedIn = () => {
  return Boolean(localStorage.getItem("user"));
};
