import React, { useState } from 'react';

// Importación de componentes
import Header from './Components/Header';
import RolSelector from './components/RolSelector';
import ClienteForm from './components/ClienteForm';
import AdminForm from './components/AdminForm';
import RegistroForm from './components/RegistroForm';

// Importación de estilos
import './App.css';

// Componente principal que gestiona el flujo de autenticación
function App() {
  // Estado que controla el rol activo seleccionado por el usuario
  const [rolActivo, setRolActivo] = useState('cliente');

  return (
    <div className="app-container">
      {/* Encabezado de la aplicación */}
      <Header />

      {/* Contenedor principal */}
      <div className="main-container">
        <div className="login-card">
          {/* Selector de rol */}
          <RolSelector rolActivo={rolActivo} setRolActivo={setRolActivo} />

          {/* Renderizado condicional según el rol activo */}
          {rolActivo === 'cliente' && <ClienteForm />}
          {rolActivo === 'admin' && <AdminForm />}
          {rolActivo === 'registro' && <RegistroForm setRolActivo={setRolActivo} />}
        </div>
      </div>
    </div>
  );
}

export default App;