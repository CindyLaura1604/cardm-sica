import "./App.css";

function Cabecalho() {
  return (<h1>Spotify</h1>);
}

function Nome() {
  return (<h2>Mystery of Love</h2>);
}

function Artista() {
  return (<p>Sufjan Stevens</p>);
}

function BotaoOuvir() {
  return( <button>Ouvir</button>);
}

function App() {
  return (
    <div className="informacoes-musica">
      <Cabecalho />
      <Nome />
      <Artista />
      <BotaoOuvir />
    </div>
  );
}

export default App;  