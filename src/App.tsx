import BootScreen from './components/BootScreen';
import './App.css'; // Vamos manter, mas esvaziar o conteúdo

function App() {
  // O componente BootScreen deve ser renderizado no nível raiz
  // para que os estilos de altura/largura total funcionem.
  return <BootScreen />;
}

export default App;