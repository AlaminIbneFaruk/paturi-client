import { Navigate, useLocation } from "react-router";
import useAuth from "../../Hooks/useAuth";

const PrivateRoutes = ({children}) => {
  const {user, loading}=useAuth();
  let location = useLocation();
  if(loading){
    return <span className="loading loading-ring text-4xl loading-xl"></span>;
  }
  if(!user){
    return <Navigate to="/login" state={{from:location}} replace></Navigate>
  }
  return children;
};

export default PrivateRoutes;