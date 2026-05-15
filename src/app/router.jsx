import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { lazy } from "react";

const Home = lazy(() => import("../pages/Home"));
const Saved = lazy(() => import("../pages/SavedJobs"));
const Login = lazy(() => import("../pages/Login"));
const Candidate = lazy(() => import("../pages/CandidateDashboard"));
const Recruiter = lazy(() => import("../pages/RecruiterDashboard"));
const PostJob = lazy(() => import("../pages/PostJob"));
const EditJob = lazy(() => import("../pages/EditJob"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/saved", element: <Saved /> },
      { path: "/login", element: <Login /> },
      { path: "/candidate", element: <Candidate /> },
      { path: "/recruiter", element: <Recruiter /> },
      { path: "/post-job", element: <PostJob /> },
      { path: "/edit-job/:id", element: <EditJob /> }, // ✅ NEW
    ],
  },
]);