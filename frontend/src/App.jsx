import { IntroScreen } from "./screens/introScreen"
import Login from "./screens/loginScreen/index.jsx"
import Signup from "./screens/signupScreen/index.jsx"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoutes from "./components/protectedRoutes/index.jsx"

import { Routes, Route } from "react-router-dom"
import { Menu } from "./screens/mainMenu"
import { StoryScreen } from "./screens/storyScreen"
import "./App.css";
import { LoadingScreen } from "./screens/loadingScreen";
import Chapter1 from "./screens/chapters/Chapter1";
import Chapter1Game from "./screens/game/Chapter1Game.jsx";

import Chapter2 from "./screens/chapters/chapter2.jsx";
import Chapter2Game from "./screens/game/Chapter2Game.jsx";

import AdminLayout from "./admin/components/AdminLayout.jsx"
import Dashboard from "./admin/screens/Dashboard.jsx"
import Players from "./admin/screens/Players.jsx"
import AdminRoute from "./admin/components/adminRoutes/index.jsx"
import Feedbacks from "./admin/screens/Feedbacks.jsx"
import FeedbackScreen from "./screens/feedbackScreen/index.jsx"
import Chapters from "./admin/screens/Chapters.jsx";
import Profile from "./admin/screens/Profile.jsx";
import SystemInfo from "./admin/screens/SystemInfo.jsx";
import ChaptersScreen from "./screens/chaptersScreen/index.jsx";
function App() {
  return (
    <>
      <Routes>

        <Route path='/' element={<IntroScreen />}></Route>

        <Route path='/login' element={<Login />}></Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />} >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="players" element={<Players />} />
            <Route path="feedbacks" element={<Feedbacks />} />
            <Route path="chapters" element={<Chapters />} />
            <Route path="profile" element={<Profile />}></Route>
            <Route path="system-info" element={<SystemInfo />}></Route>
          </Route>
        </Route>


        <Route path='/signup' element={<Signup />}></Route>

        <Route element={<ProtectedRoutes />}>
          <Route path='/story' element={<StoryScreen />}></Route>
          <Route path='/menu' element={<Menu />}></Route>
          <Route path="/chapters" element={<ChaptersScreen />}></Route>
          <Route path="/feedback" element={<FeedbackScreen />}></Route>
          <Route path='/loading' element={<LoadingScreen />}></Route>
          <Route path='/chapter1' element={<Chapter1 />}></Route>
          <Route path="/game/chapter1" element={<Chapter1Game />} />
          <Route path='/chapter2' element={<Chapter2 />}></Route>
          <Route path="/game/chapter2" element={<Chapter2Game />} />

        </Route>


      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </>
  )
}
export default App