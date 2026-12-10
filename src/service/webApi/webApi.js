import axios from "axios";

let instance = axios.create({
  baseURL: process.env.API_END_POINT,
  responseType: "json",
});

// instance.defaults.headers.common["Authorization"] = localStorage.getItem("token");

export default instance;
