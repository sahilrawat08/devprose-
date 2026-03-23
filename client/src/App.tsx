import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { Layout } from "@/components/Layout";

// Tool Pages
import { HashGenerator } from "@/pages/HashGenerator";
import { RegexTester } from "@/pages/RegexTester";
import { Formatter } from "@/pages/Formatter";
import { JwtDecoder } from "@/pages/JwtDecoder";
import { CronBuilder } from "@/pages/CronBuilder";
import { ApiTester } from "@/pages/ApiTester";

import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/hash" replace />} />
            <Route path="/hash" element={<HashGenerator />} />
            <Route path="/regex" element={<RegexTester />} />
            <Route path="/format" element={<Formatter />} />
            <Route path="/jwt" element={<JwtDecoder />} />
            <Route path="/cron" element={<CronBuilder />} />
            <Route path="/api" element={<ApiTester />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-right" richColors theme="system" />
    </ThemeProvider>
  );
}

export default App;
