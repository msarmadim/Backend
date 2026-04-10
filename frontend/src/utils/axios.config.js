import axios from "axios";
import {BaseUrl_API} from "./baseUrl"

export const TokenGet = () => {
    const token = JSON.parse(localStorage.getItem("adminProfile"))?.token
      if (token) {
          return token;
      } else {
          console.log("Token not found in local storage");
          return null;
      }
  }
  
  const getAxiosInstance = () => {
      const token = TokenGet();
      const instance = axios.create({
        baseURL: BaseUrl_API,
        headers: {
          SECRET_KEY:import.meta.env.VITE_BASE_URL_SECRET_KEY,
          PUBLISH_KEY:import.meta.env.VITE_BASE_URL_PUBLISH_KEY,
          'Authorization': `Bearer ${token}`
        },
      });
   
      return instance;
  };
  
  export default getAxiosInstance;



