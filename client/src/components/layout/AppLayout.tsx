import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import { AuthModal } from "../auth/AuthModal";
import { ScrollProgressBar } from "../common/ScrollProgressBar";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[#11110f] text-white flex flex-col justify-between">
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
      <AuthModal />
    </div>
  );
};

export default AppLayout;