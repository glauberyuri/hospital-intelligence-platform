import axios from "axios";

const api = axios.create({
  baseURL: "http://10.0.10.254:8000/api/",
});

export default api;