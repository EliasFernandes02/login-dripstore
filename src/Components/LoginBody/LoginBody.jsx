import "./LoginBody.css"
import Icone from "../../assets/icone.png"
function LoginBody() {

    return (
        <>
            <section id="login-body">
                <div id="form">
                    <div id="titles">
                        <h1>Acesse sua conta</h1>
                        <p>Novo cliente ? Então registre-se <a href="">aqui</a></p>
                    </div>
                    <div id="form-input">
                        <label >Login *</label>
                        <input type="text" placeholder="Insira seu login ou email" />

                        <label>Senha *</label>
                        <input type="password" placeholder="Insira sua senha" />

                        <a href="">Esqueci minha senha</a>
                    </div>
                    <div id="access-account">
                        <button>Acessar minha conta</button>
                        <div id="login-with">
                            <p>Ou faça login como</p>
                            <img src={Icone} alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default LoginBody
