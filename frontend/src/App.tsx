import "./styles/variables.css";
import "./styles/animations.css";
import "./styles/globals.css";
import "./styles/monochrome.css";

import { ContentProvider } from "./context/ContentContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { AppRoutes } from "./routes/AppRoutes";

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ContentProvider>
          <AppRoutes />
        </ContentProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
