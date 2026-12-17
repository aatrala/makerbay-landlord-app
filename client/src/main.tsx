import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { useLocation } from "wouter";
import { AuthProvider, useAuth } from "./contexts/auth-context";
import { Daybook } from "./pages/daybook/Daybook";
import "./index.css";

// Keep dashboard, tenant and reporting code out of the public homepage bundle.
const App = lazy(() => import("./App"));

function Site() {
  const [path] = useLocation();
  const { isAuthenticated, isLoading } = useAuth();
  const loading = <div className="grid min-h-screen place-items-center text-muted" role="status">Loading Manage Homestay…</div>;

  if (path === "/") {
    if (isLoading) return loading;
    if (!isAuthenticated) return <Daybook />;
  }
  return <Suspense fallback={loading}><App /></Suspense>;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Site />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);
