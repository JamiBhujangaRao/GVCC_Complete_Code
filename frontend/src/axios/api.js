import axios from "axios";

export const instance = axios.create({
  baseURL: "https://gvcc-backend-f4le.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;