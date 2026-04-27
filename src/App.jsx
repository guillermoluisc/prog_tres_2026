import './App.css'
import { useContador } from './hooks/useContador';
import { useInput } from './hooks/useInput';
import { usePosts } from './hooks/usePosts';
function App() {

  //1
  const { contador, incrementar, decrementar, reset } = useContador();

  //2
  const nombre = useInput("");
  const email = useInput("");

  //3
  const { posts, loading } = usePosts();
  if (loading) return <p>Cargando...</p>;


  return (
    <div>
      {/* 1 */}
      <h1>Contador: {contador}</h1>

      <button onClick={incrementar}>+</button>
      <button onClick={decrementar}>-</button>
      <button onClick={reset}>Reset</button>

      {/* 2 */}
      <hr />
      <input placeholder="Nombre" {...nombre} />
      <input placeholder="Email" {...email} />

      <hr />

      <p>Nombre: {nombre.value}</p>
      <p>Email: {email.value}</p>
      {/* 3 */}

       <hr />

       <div>
        <h1>Posts</h1>
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App
