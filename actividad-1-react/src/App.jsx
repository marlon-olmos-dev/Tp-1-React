import './App.css';

// ----- Componente TarjetaPerfil: definido en este mismo archivo -----
function TarjetaPerfil({ nombre, rol, activo }) {
  // 1) Completá: la inicial del nombre, en mayúscula
  const inicial = nombre.charAt(0).toUpperCase();

  // 2) Completá: objeto de estilos en línea para el estado
  const estiloEstado = {
    color: activo ? '#16a34a' : '#dc2626',
    fontWeight: 'bold'
  };

  return (
    <div className="tarjeta">
      <h2>{`${inicial} — ${nombre}`}</h2>
      <p>Rol: {rol}</p>
      <p style={estiloEstado}>
        Estado: {activo ? 'Activo' : 'Inactivo'}
      </p>
      <button onClick={() => alert('Hola, ' + nombre)}>
        Saludar
      </button>
    </div>
  );
}

// ----- Componente principal: usa TarjetaPerfil dos veces -----
function App() {
  return (
    <div className="App">
      <h1>Equipo de Desarrollo</h1>
      <TarjetaPerfil nombre="Ana Gomez" rol="Frontend" activo={true} />
      <TarjetaPerfil nombre="Luis Perez" rol="Backend" activo={false} />
    </div>
  );
}

export default App;

// OLMOS MARLON NAHUEL 