import { Routes, Route, Navigate } from "react-router-dom";
import Register     from "./pages/Register";
import Login        from "./pages/Login";
import Dashboard    from "./pages/Dashboard";
import Quizzes      from "./pages/Quizzes";
import QuizAttempt  from "./pages/QuizAttempt";
import CreateQuiz   from "./pages/CreateQuiz";
import Roadmap      from "./pages/Roadmap";
import ProtectedRoute from "./components/common/ProtectedRoute";
import AiStudio from "./pages/AiStudio";


const Protected = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;

const App = () => (
  <Routes>
    <Route path="/"               element={<Navigate to="/login" replace />} />
    <Route path="/register"       element={<Register />} />
    <Route path="/login"          element={<Login />} />
    <Route path="/dashboard"      element={<Protected><Dashboard /></Protected>} />
    <Route path="/quizzes"        element={<Protected><Quizzes /></Protected>} />
    <Route path="/quizzes/create" element={<Protected><CreateQuiz /></Protected>} />
    <Route path="/quizzes/:id"    element={<Protected><QuizAttempt /></Protected>} />
    <Route path="/roadmap"        element={<Protected><Roadmap /></Protected>} />
    <Route path="/ai-studio" element={<Protected><AiStudio /></Protected>} />
  </Routes>
);

export default App;
