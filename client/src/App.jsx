import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import Navbar from "./components/Navbar.jsx";
import FloatingChatButton from "./components/FloatingChatButton.jsx";
// Add a WithNavbar wrapper component (inside App.jsx, above the App function)
const WithNavbar = ({ children }) => (<>
    <Navbar />
    {children}
  </>);
export default function App() {
    return (<BrowserRouter>
      <AuthProvider>
        <Toaster position="top-center"/>
        <Routes>
          <Route path="/" element={<WithNavbar><HomePage /></WithNavbar>}/>
          <Route path="/login" element={<LoginPage />}/>
          <Route path="/signup" element={<SignupPage />}/>
        </Routes>
        <FloatingChatButton />
      </AuthProvider>
    </BrowserRouter>);
}
