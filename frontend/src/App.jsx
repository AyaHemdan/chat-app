import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LogInPage from "./pages/LogInPage";
import SettingPage from "./pages/SettingPage";
import ProfilePage from "./pages/ProfilePage";
import {useAuthStore} from "./store/useAuthStore";
import {useThemeStore} from "./store/useThemeStore";
import {Loader} from "lucide-react";
import {Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
const App = () => {
  const { authUser, checkAuth, isCheckKingAuth, onLineUsers } = useAuthStore();
  const { theme } = useThemeStore();
  console.log({onLineUsers})

      useEffect(() => {
        checkAuth();
      }, [checkAuth]);

      // تحديث الثيم على الـ HTML tag
      useEffect(() => {
        document.querySelector("html").setAttribute("data-theme", theme);
      }, [theme]);

      console.log({ authUser });
  if (isCheckKingAuth && !authUser) {
  return (
    <div className="flex items-center justify-center h-screen">
      <Loader className="size-10 animate-spin"/>
    </div>
  );
}

  return (
   <div data-theme={theme}>
    <Navbar/>
    <Routes>
        <Route path="/" element={authUser ?<HomePage/> : <Navigate to="/login"/>}/>
        <Route path="/signup" element={!authUser ?<SignUpPage/> : <Navigate to="/"/>}/>
        <Route path="/login" element={!authUser ? <LogInPage/> : <Navigate to="/"/>}/>
        <Route path="/setting" element={<SettingPage/>}/>
        <Route path="/profile" element={authUser ?<ProfilePage/> : <Navigate to="/login"/>}/>
    </Routes>

    <Toaster/>
   </div>
  );
};

export default App;
