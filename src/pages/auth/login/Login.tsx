import {useState} from "react";
import { useLogin } from "./hook/useLogin";
import { Link } from "react-router-dom";
import bgfundo from  "../../../assets/bg-login2.png"
import { Button } from "../../../components/ui/button";

function Login(){
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const {mutate , isPending} = useLogin();

    const handleEntrar = async () => {
       mutate({email, senha});
    };

    return (
        <main className="flex h-screen max-md:justify-center max-md:items-center max-md:bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url('/bg-login.jpg')] max-md:bg-cover max-md:bg-center max-md:bg-no-repeat">
            <form action="" className="flex flex-col items-center justify-center text-center p-8 md:w-1/2">
                <h3 className="text-text font-title text-xl m-3 max-md:text-amber-50">Entre na sua conta</h3>
                <label htmlFor="" className="m-3 flex flex-col items-start">
                    <span className="font-text mb-1 max-md:text-amber-50">Email</span>
                    <input className="bg-input rounded-sm pl-22 p-1 " type="email" value={email} onChange={e => setEmail(e.target.value)}/>
                </label>
                <label htmlFor="" className="m-1 flex flex-col items-start">
                    <span className="font-text mb-1 max-md:text-amber-50">Senha</span>
                    <input className="bg-input rounded-sm pl-22 p-1" type="password" value={senha} onChange={e => setSenha(e.target.value)}/>
                </label>
                <Button className="m-7 bg-button-primary text-button-primary-text transition-all duration-150 ease-out hover:bg-button-primary-hover hover:cursor-pointer hover:-translate-y-0.5 active:scale-95 " type="button" onClick={handleEntrar} disabled={isPending}>
                    {isPending ? "entrando ..." : "entrar"}
                </Button>
                <h3 className="font-text text-muted">Não é membro? <Link className="text-secondary" to={"/"}>registre-se</Link></h3>
            </form>

            <section className="hidden md:block md:w-1/2 bg-cover bg-center bg-no-repeat">
                <img src={bgfundo} alt="" className="h-full w-full" />
            </section>
        </main>
    )
}

export default Login;