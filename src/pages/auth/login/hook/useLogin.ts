import { useMutation } from "@tanstack/react-query";
import { loginService } from "../services/loginService";
import type { LoginTypes } from "../types/loginTypes";
import { toast } from "react-toastify";
import type { AxiosResponse } from "axios";
import type { LoginResponse } from "../types/loginResponse";
import {useNavigate } from "react-router-dom";

export function useLogin(){
    const navigate = useNavigate()
    
    return useMutation<AxiosResponse<LoginResponse>, any, LoginTypes>({
        mutationFn: (data) => loginService(data),

        onSuccess: (res) => {
            localStorage.setItem("token", res.data.token);
            toast.success("Login realizado com sucesso!");
            navigate("/")
        },

        onError: () => {
            toast.error("Erro ao realizar login");
        },
    });
}