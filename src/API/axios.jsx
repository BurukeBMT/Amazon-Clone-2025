import axios from"axios"
const axiosInstance = axios.create({
  baseURL: "https://amazon-api-1-pm1y.onrender.com",
});
export {axiosInstance};