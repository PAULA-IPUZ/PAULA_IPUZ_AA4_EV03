import React, { useState } from 'react';

function AdminForm() {
  const [documento, setDocumento] = useState('');
  const [tipoDoc, setTipoDoc] = useState('');
  const [clave, setClave] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleLogin = () => {
    if (!tipoDoc || !documento || !clave) {
      setMensaje('Complete todos los campos.');
    } else if (clave.length < 8) {
      setMensaje('Contraseña mínimo 8 caracteres.');
    } else {
      setMensaje('Administrativo autenticado correctamente ✅');
    }
  };

  return (
    <div className="formulario form-visible">
      <select value={tipoDoc} onChange={(e) => setTipoDoc(e.target.value)}>
        <option value="">Seleccione su Documento</option>
        <option value="Cédula">Cédula</option>
        <option value="Pasaporte">Pasaporte</option>
      </select>
      <input type="text" placeholder="Número de Documento" value={documento} onChange={(e) => setDocumento(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={clave} onChange={(e) => setClave(e.target.value)} />
      <button className="login-btn" onClick={handleLogin}>Iniciar sesión</button>
      <div className={mensaje.includes('✅') ? 'mensaje-exito' : 'mensaje-error'}>{mensaje}</div>
    </div>
  );
}

export default AdminForm;