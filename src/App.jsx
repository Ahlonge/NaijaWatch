import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import StartPage from "./pages/StartPage.jsx";
import FeedPage from "./pages/FeedPage.jsx";
import ReportPage from "./pages/ReportPage.jsx";
import StatsPage from "./pages/StatsPage.jsx";
import MessagesPage from "./pages/MessagesPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import PostDetailPage from "./pages/PostDetailPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<StartPage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/messages/:id" element={<MessagesPage />} />
        <Route path="/post/:id" element={<PostDetailPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/account" element={<AccountPage />} />
      </Route>
    </Routes>
  );
}
