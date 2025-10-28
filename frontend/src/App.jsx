import PostulanteCard from "./Components/PostulanteCard";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <PostulanteCard id={1} /> {/* cambia el ID según el postulante */}
    </div>
  );
}

export default App;
