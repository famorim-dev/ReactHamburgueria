import { API } from "../../../../utils/api";
import type { LoginTypes } from "../types/loginTypes";

export function loginService( data : LoginTypes){
    return API.post("/auth/login", data);
}