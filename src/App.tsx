import "./shared/styles/variables.css";
import "./shared/styles/animations.css";
import "./shared/styles/globals.css";
import "./shared/styles/monochrome.css";

import { ContentProvider } from "./modules/content";
import { AppRoutes } from "./modules/site";
import { ErrorBoundary, ThemeProvider } from "./shared";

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
