import { useMutation } from "@tanstack/react-query";
import { loginService } from "../services/loginService";
import type { LoginTypes } from "../types/loginTypes";
import { toast } from "react-toastify";
import type { AxiosResponse } from "axios";
import type { LoginResponse } from "../types/loginResponse";


export function useLogin(){
    return useMutation<AxiosResponse<LoginResponse>, any, LoginTypes>({
        mutationFn: (data) => loginService(data),

        onSuccess: (res) => {
            localStorage.setItem("token", res.data.token);
            toast.success("Login realizado com sucesso!");
        },

        onError: () => {
            toast.error("Erro ao realizar login");
        },
    });
}