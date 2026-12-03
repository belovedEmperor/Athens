import App from "./App";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import ErrorPage from "./components/ErrorPage";
import Settings from "./components/Settings";
import UserProfileFull from "./components/UserProfileFull";
import ChatFull from "./components/ChatFull";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "auth",
        children: [
          {
            path: "register",
            element: <RegisterForm />,
          },
          {
            path: "login",
            element: <LoginForm />,
          },
        ],
      },
      {
        path: "settings",
        element: <Settings />,
      },
      { path: "users/:id", element: <UserProfileFull /> },
      { path: "chats/:id", element: <ChatFull /> },
    ],
  },
];

export default routes;
