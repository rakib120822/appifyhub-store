import { useNavigate } from "react-router";
import appErrorImg from "../../assets/App-Error.png";

function AppNotAvailable() {
    const navigate = useNavigate();
  return (
    <div className="max-w-[1200px] mx-auto  flex flex-col justify-center items-center my-10 text-center gap-5">
          <img src={appErrorImg} alt="error page image" />
    
          <div>
            <h1 className="font-semibold text-5xl mb-3">Oops,App not found!</h1>
            <p className="text-xl text-[#627382]">
              No App Available
            </p>
          </div>
    
          <button
            onClick={() => navigate("/apps")}
            className="bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white rounded-lg px-6 py-2 font-semibold "
          >
            Go Back!
          </button>
        </div>
  )
}

export default AppNotAvailable
