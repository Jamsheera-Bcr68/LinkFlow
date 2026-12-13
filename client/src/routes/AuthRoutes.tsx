import { Route } from "react-router-dom";
import SignupPage from "../presentation/pages/Signup";
import LoginPage from "../presentation/pages/LoginPage";


export const AuthRoutes = () => {
  return (
   <>
      <Route path="signup" element={<SignupPage />}></Route>
      <Route path="login" element={<LoginPage />}></Route>
      
      <Route path="urls" element={<LoginPage />}></Route></>
      
   
  );
};
