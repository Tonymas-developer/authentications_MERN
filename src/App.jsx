import {Routes, Route} from 'react-router-dom'
import FloatShape from "../components/FloatShape";
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage';
import HomePage from './pages/HomePage';
import EmailVerification from './pages/EmailVerification';
import {Toaster} from "react-hot-toast"
import useAuthStore from '../store/AuthStore';
import { useEffect } from 'react';

function App() {
  const {isCheckingAuth, checkAuth, user, isAuthenticated} = useAuthStore()

  useEffect(()=>{
    checkAuth()
  }, [checkAuth])

  console.log(user, isAuthenticated);
  
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex items-center justify-center relative overflow-hidden'>
      <FloatShape color="bg-green-500" size="w-64 h-64" top="-5%" left="10%" delay={0}/>
      <FloatShape color="bg-emerald-500" size="w-48 h-48" top="70%" left="80%" delay={5}/>
      <FloatShape color="bg-lime-500" size="w-32 h-32" top="40%" left="-10%" delay={2}/>


      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path="/signup" element={<SignUpPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path='/verify-email' element={<EmailVerification/>}/>
      </Routes>

      <Toaster/>
    </div>
  );


}

export default App;
