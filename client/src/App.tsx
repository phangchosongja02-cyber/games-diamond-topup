/** Signal Core: routes keep the premium gaming-fintech experience coherent and escape routes visible. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import "./signal-core.css";
import "./universe.css";
import "./worldline-extension.css";
import { ThemeProvider } from "./contexts/ThemeContext";
import Games from "./pages/Games";
import GameDetail from "./pages/GameDetail";
import Help from "./pages/Help";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Offers from "./pages/Offers";
import Store from "./pages/Store";
import TrackOrder from "./pages/TrackOrder";
import { Route, Switch } from "wouter";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/games" component={Games} />
      <Route path="/games/:slug" component={GameDetail} />
      <Route path="/store" component={Store} />
      <Route path="/offers" component={Offers} />
      <Route path="/track-order" component={TrackOrder} />
      <Route path="/help" component={Help} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster theme="dark" position="top-right" richColors />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
