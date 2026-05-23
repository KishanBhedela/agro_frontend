import axios from "axios";
import Cookies from "js-cookie";

export const getToken = () => Cookies.get("token");

export const setToken = (token) => {
  if (!token) return;
  Cookies.set("token", token, { expires: 7, sameSite: "Lax" });
};

export const clearToken = () => {
  Cookies.remove("token");
};

export const checkSession = async () => {
  try {
    const token = getToken();
    if (!token) return { isAuth: false, session: null };

    const result = await axios.get("http://localhost:8000/session", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const userData = result.data?.userData || {};
    return {
      isAuth: Boolean(userData.isAuth),
      session: userData.session || null,
    };
  } catch {
    clearToken();
    return { isAuth: false, session: null };
  }
};

export default checkSession;
