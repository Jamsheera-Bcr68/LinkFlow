import type { RegisterFormData } from "../presentation/components/auth/SignupForm";

import api from "../libraries/axios";
import { API_ENDPOINTS } from "./api.endpoints";
import type { LoginFormData } from "../presentation/components/auth/LoginForm";

export const authService = {
  async signup(data: Omit<RegisterFormData, "confirmPassword">) {
   

    const response = await api.post(API_ENDPOINTS.SIGNUP, data);
    return response.data;
  },
  async login(data: Omit<LoginFormData,'rememberMe'>) {
   
    const response = await api.post(API_ENDPOINTS.LOGIN, data);
    return response.data;
  },
  async logout() {
     console.log("from logout service");
    const response = await api.post(API_ENDPOINTS.LOGOUT);
    console.log('logut response');
    
    return response.data;
  },
};
