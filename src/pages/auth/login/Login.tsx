import {useState} from "react";
import { useLogin } from "./hook/useLogin";

function Login(){
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const {mutate , isPending} = useLogin();

    const handleEntrar = async () => {
       mutate({email, senha});
    };

    return (
        <main>
            <form action="">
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
        </main>
    )
}

export default Login;