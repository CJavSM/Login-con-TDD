import React, { useState } from "react";
import '../styles/FormLogin.css';

const FormLogin = () => {
  const [codigo, setCodigo] = useState("");
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");

  const isDisabled = codigo === "" || usuario === "" || contraseña === "";

  const handleLogin = (e) => {
    e.preventDefault();
    // Aquí se llamaría a la función Login
    if (!isDisabled) {
      Login({ codigo, usuario, contraseña });
    }
  };

  // Simulación de función Login
  const Login = (values) => {
    // eslint-disable-next-line no-console
    console.log("Login", values);
  };

  return (
    <div className="loginContainer">
      <form className="loginForm" onSubmit={handleLogin}>
    <h1>Login</h1>
      <div>
      <label>
        Código de cliente:
        <br />
        <input
          type="text"
          name="codigo"
          value={codigo}
          onChange={e => setCodigo(e.target.value)}
        />
      </label>
      </div>
      <div>
      <label>
        Usuario:
        <br />
        <input
          type="text"
          name="usuario"
          value={usuario}
          onChange={e => setUsuario(e.target.value)}
        />
      </label>
      </div>
      <div>
      <label>
        Contraseña:
        <br />
        <input
          type="password"
          name="contraseña"
          value={contraseña}
          onChange={e => setContraseña(e.target.value)}
        />
      </label>
      </div>
      
      <button type="submit" disabled={isDisabled}>Iniciar sesión</button>
    </form>
    </div>
  );
};

export default FormLogin;
