import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import PageNotFound from "./pages/PageNotFound";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import AppLayout from "./ui/AppLayout";
import DashBoard from "./pages/DashBoard";
import Analytics from "./pages/Analytics";
import BudgetPage from "./pages/BudgetPage";
import Expense from "./pages/Expense";
import BudgetSummary from "./components/Dashboard/BudgetSummary";
import BudgetDetailPage from "./pages/BudgetDetailPage";
import MonthlyBudgetsPage from "./pages/MonthlyBudgetsPage";
import PersonalBudgetPage from "./pages/PersonalBudgetPage";
import Chatbot from "./pages/Chatbot";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Dashboard Routes */}
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<DashBoard />}>
              {/* Nested child routes */}
              <Route index element={<BudgetSummary />} /> {/* default child */}
            </Route>
            <Route path="details/:category" element={<BudgetDetailPage />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="budgetpage" element={<BudgetPage />} />
            <Route path="monthly-budgets" element={<MonthlyBudgetsPage />} />
            <Route path="personal-budget" element={<PersonalBudgetPage />} />
            <Route path="expense" element={<Expense />} />
            <Route path="chatbot" element={<Chatbot />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Landing Page */}
          <Route index element={<LandingPage />} />
          
          {/* 404 */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
