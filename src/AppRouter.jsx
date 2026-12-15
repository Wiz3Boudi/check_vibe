import { Routes, Route } from "react-router-dom";
import Onboarding from "./layouts/Onboarding";
import Login from "./layouts/Login";
import CreateAccount from "./layouts/CreateAccount";
import Feeds from "./pages/Feeds";
import MainLayout from "./layouts/MainLayout";
import Messages from "./pages/Messages";
import SearchExplore from "./pages/SearchExplore";
import Reels from "./pages/Reels";
import Notifications from "./pages/Notification";
import Profile from "./pages/Profile";
import CreatePost from "./pages/CreatePost";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Onboarding />} />
      <Route path="/login" element={<Login />} />
      <Route path="/sing-up" element={<CreateAccount />} />
      <Route element={<MainLayout />}>
        <Route path="/feeds" element={<Feeds />} />
        <Route path="/search-explore" element={<SearchExplore />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile/:userId" element={<Profile />} />
        <Route path="/post" element={<CreatePost />} />
      </Route>
    </Routes>
  );
}
