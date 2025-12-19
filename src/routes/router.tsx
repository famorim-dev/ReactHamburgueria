import { Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home.tsx";
import Login from "../pages/auth/login/Login.tsx";
import NotFound from "../pages/notFound/NotFound.tsx";

function Rotas(){
    return(
        <Routes>
            <Route path="/" element={< Home/>}/>
            <Route path="/login" element={< Login/>}/>
            
            <Route path="*" element={< NotFound/>}/>
        </Routes>
    )
}

export default Rotas;