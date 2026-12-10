import axios from "axios";

//FOR LOCAL SERVER
// const devApi = "http://localhost:3000/api/v1";
// const devApi = "http://192.168.29.96:8000/api/v1";
const devApi = "http://65.0.243.48/api/v1";

//FOR live SERVER
const prodApi = "https://api.sayanwebwork.site/api/v1";

let instance = axios.create({
  baseURL: prodApi,
  // baseURL: devApi,
  responseType: "json",
});

// instance.defaults.headers.common["Authorization"] = localStorage.getItem("token");

export default instance;
