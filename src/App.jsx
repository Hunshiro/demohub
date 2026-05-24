import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import MockTestsPage from "./pages/MockTestsPage";
import InstructionsPage from "./pages/InstructionsPage";
import QuizPage from "./pages/QuizPage";
import ResultsPage from "./pages/ResultsPage";
import AuthPage from "./pages/AuthPage";
import { useHashRoute } from "./utils/useHashRoute";

function App() {
  const route = useHashRoute();

  if (route === "auth") {
    return <AuthPage />;
  }

  if (route === "dashboard") {
    return <DashboardPage />;
  }

  if (route === "mock-tests") {
    return <MockTestsPage />;
  }

  if (route === "test-instructions") {
    return <InstructionsPage />;
  }

  if (route === "quiz") {
    return <QuizPage />;
  }

  if (route === "results") {
    return <ResultsPage />;
  }

  return <LandingPage />;
}

export default App;
