import AppRouter from "./routes/AppRouter";
import { AuthProvider } from "./context/AuthContext";
import ToastProvider from "./components/common/ToastProvider";
import ErrorBoundary from "./components/common/ErrorBoundary";
export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ToastProvider />
        <AppRouter />
      </AuthProvider>
    </ErrorBoundary>
  );
}