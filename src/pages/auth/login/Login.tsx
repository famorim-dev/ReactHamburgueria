import {useState} from "react";
import { useLogin } from "./hook/useLogin";
import bgfundo from  "../../../assets/bg-login2.png"

function Login(){
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const {mutate , isPending} = useLogin();

    const handleEntrar = async () => {
       mutate({email, senha});
    };

    return (
        <main className="flex h-screen max-md:justify-center max-md:items-center">
            <form action="" className="flex flex-col items-center justify-center p-8 md:w-1/2">
                <h3>Entre na sua conta</h3>
                <label htmlFor="">
                    <span>email</span>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)}/>
                </label>
                <label htmlFor="">
                    <span>senha</span>
                    <input type="password" value={senha} onChange={e => setSenha(e.target.value)}/>
                </label>
                <button type="button" onClick={handleEntrar} disabled={isPending}>
                    {isPending ? "entrando ..." : "entrar"}
                </button>
            </form>

            <section className="hidden md:block md:w-1/2 bg-cover bg-center bg-no-repeat">
                <img src={bgfundo} alt="" className="h-full w-full" />
            </section>
        </main>
    )
}

export default Login;