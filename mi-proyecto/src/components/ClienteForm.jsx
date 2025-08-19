import React, { useState } from 'react';

function ClienteForm() {
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [mensaje, setMensaje] = useState('');

  const validarCorreo = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleLogin = () => {
    if (!correo || !clave) {
      setMensaje('Complete todos los campos.');
    } else if (!validarCorreo(correo)) {
      setMensaje('Correo electrónico inválido.');
    } else if (clave.length < 8) {
      setMensaje('Contraseña mínimo 8 caracteres.');
    } else {
      const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
      const encontrado = usuarios.find(u => u.correo === correo && u.clave === clave);
      setMensaje(encontrado ? 'Cliente autenticado correctamente ✅' : 'Usuario o contraseña incorrectos.');
    }
  };

  return (
    <div className="formulario form-visible">
      <input type="text" placeholder="Usuario (correo electrónico)" value={correo} onChange={(e) => setCorreo(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={clave} onChange={(e) => setClave(e.target.value)} />
      <button className="login-btn" onClick={handleLogin}>Iniciar sesión</button>
      <div className={mensaje.includes('✅') ? 'mensaje-exito' : 'mensaje-error'}>{mensaje}</div>
    </div>
  );
}

export default ClienteForm;