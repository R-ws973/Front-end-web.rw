// main Component
function App() {
  console.log(" App 컴포넌트 Rendering");
  return (
    <div>
      <Header />
      <Nav />
      <Article />
    </div>
  );
}

// main Component
function Header() {
  console.log("Header 컴포넌트 Rendering");
  return (
    <header>
      <h1>
        <a href="/">WEB</a>
      </h1>
    </header>
  );
}

// Nav Component
function Nav() {
  console.log("Nav 컴포넌트 Rendering");
  return (
    <nav>
      <ol>
        <li>
          <a href="/read/1">html</a>
        </li>
        <li>
          <a href="/read/2">css</a>
        </li>
        <li>
          <a href="/read/3">js</a>
        </li>
      </ol>
    </nav>
  );
}

// Article Component
function Article() {
  console.log(" Article 컴포넌트 Rendering");
  return (
    <article>
      <h2>Welcome</h2>
      Hello, WEB
    </article>
  );
}

export default App;
