import { Navigate,Outlet } from "react-router-dom";
function PrivateRoute(){
    const isLoggedIn=localStorage.getitem("isLoggedIn");
    return isLoggedIn?<outlet/>:<navigate to="/"replace/>;
}
export default PrivateRoute;