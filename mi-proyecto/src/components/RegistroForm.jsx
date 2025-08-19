import React, { useState } from 'react';

function RegistroForm({ setRolActivo }) {
  const [form, setForm] = useState({
    nombre: '', correo: '', telefono: '', direccion: '', ciudad: '',
    fechaNacimiento: '', clave: '', confirmarClave: ''
  });
  const [mensaje, setMensaje] = useState('');

  const validarCorreo = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleRegistro = () => {
    const { nombre, correo, telefono, direccion, ciudad, fechaNacimiento, clave, confirmarClave } = form;
    if (Object.values(form).some(v => !v)) return setMensaje('Complete todos los campos.');
    if (!validarCorreo(correo)) return setMensaje('Correo inválido.');
    if (clave.length < 8) return setMensaje('Contraseña mínimo 8 caracteres.');
    if (clave !== confirmarClave) return setMensaje('Las contraseñas no coinciden.');

    const edad = new Date().getFullYear() - new Date(fechaNacimiento).getFullYear();
    if (edad < 18) return setMensaje('Debe ser mayor de 18 años.');

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (usuarios.find(u => u.correo === correo)) return setMensaje('Correo ya registrado.');

    usuarios.push({ nombre, correo, telefono, direccion, ciudad, fechaNacimiento, clave });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    setMensaje('¡Registro exitoso! Ya puede iniciar sesión.');
  };

  return (
    <div className="formulario form-visible">
      {['nombre', 'correo', 'telefono', 'direccion', 'ciudad', 'fechaNacimiento', 'clave', 'confirmarClave'].map((campo) => (
        <input key={campo} type={campo.includes('clave') ? 'password' : campo === 'fechaNacimiento' ? 'date' : 'text'}
          placeholder={campo.charAt(0).toUpperCase() + campo.slice(1).replace(/([A-Z])/g, ' $1')}
          value={form[campo]} onChange={(e) => setForm({ ...form, [campo]: e.target.value })} />
      ))}
      <button className="login-btn" onClick={handleRegistro}>Registrarse</button>
      <div className={mensaje.includes('exitoso') ? 'mensaje-exito' : 'mensaje-error'}>{mensaje}</div>
      <div className="signup-link">
        <span>¿Ya tienes cuenta? <a href="#" onClick={() => setRolActivo('cliente')}>Iniciar sesión</a></span>
      </div>
    </div>
  );
}

export default RegistroForm;