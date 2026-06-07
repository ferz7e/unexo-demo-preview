import { createRoot } from "react-dom/client";
import { SessionProvider } from "./auth/providers/sessionProvider";
import "./index.css";
import { App } from "./App";
import { Provider } from "./components/ui/provider";

createRoot(document.getElementById("root")!).render(
  <Provider>
    <SessionProvider>
      <App />
    </SessionProvider>
  </Provider>,
);
