function RolSelector({ rolActivo, setRolActivo }) {
  return (
    <div className="role-buttons">
      <button className={`role-btn ${rolActivo === 'cliente' ? 'active' : ''}`} onClick={() => setRolActivo('cliente')}>👤 Clientes</button>
      <button className={`role-btn ${rolActivo === 'admin' ? 'active' : ''}`} onClick={() => setRolActivo('admin')}>👔 Administrativos</button>
      <button className={`role-btn ${rolActivo === 'registro' ? 'active' : ''}`} onClick={() => setRolActivo('registro')}>📝 Registro</button>
    </div>
  );
}
export default RolSelector;