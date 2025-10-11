import Navbar from "../Components/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer";
import { ToastContainer } from "react-toastify";
import Loader from "../Loader/Loader";

function MainLayout() {
  const navigation = useNavigation();
  const navigating = Boolean(navigation.location);
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        {navigating && <Loader/>}
        <Outlet />
      </div>
      <Footer />
      <ToastContainer />
    </div>
  );
}

export default MainLayout;
