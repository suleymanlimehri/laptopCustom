
import axios from "axios";

const api = axios.create({
  baseURL: "https://laptopcustom.onrender.com",
  withCredentials: true,
});

export default api;
