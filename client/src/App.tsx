import AppRoutes from "./routes/AppRoutes";
import { MotionProvider } from "./components/common/MotionProvider";

function App() {
  return (
    <MotionProvider>
      <AppRoutes />
    </MotionProvider>
  );
}

export default App;