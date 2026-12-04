import HomePage from "./pages/HomePage";
import { CallRequestProvider } from "./components/CallRequest/CallRequestContext";
import { LandingProvider } from "./context/LandingContext";
import MobileCallButton from "./components/ui/MobileCallButton";

// App solo envuelve la página con los proveedores globales.
function App() {
  return (
    <LandingProvider>
      <CallRequestProvider>
        <HomePage />
        <MobileCallButton />
      </CallRequestProvider>
    </LandingProvider>
  );
}

export default App;
