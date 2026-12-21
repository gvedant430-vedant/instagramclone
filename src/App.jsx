import { useState,useEffect } from "react";

function App(){
  const[theme,setTheme]=useState("light");

  useEffect(()=>{
     document.documentElement.dataset.theme = theme;
    return()=>{
      delete document.documentElement.dataset.theme;
    };
  },[theme]);

  function toggleTheme(){ 
    setTheme((currentTheme)=>
    currentTheme==="light"?"dark":"light"
  );
  }

  return(
    <main
    className="container flex-column gap-4"
    style={{paddingBlock:"var(--space-8)"}}
    >
      <header className="flex items-center justify-between flex-wrap gap-3">
        <h1>Instagram Clone</h1>

        <button 
        type="button"
        className="btn btn-secondary"
        onClick={toggleTheme}>
          {theme==="light"?"Dark Mode":"Light Mode"}
        </button>
      </header>
      <p className="text-secondary">
        Unoffical educational frontend project.
      </p>

      <hr className="divider" />

      <section className="flex-column gap-3">
        <h2>Typography System</h2>
        <h1>Heading One</h1>
        <h2>Heading Two</h2>
        <h3>Heading Three</h3>
        <p>Regular body text</p>
        <p className="text-secondary">
          Secondary text
        </p>
        <small>Small caption text</small>
      </section>

      <hr className="divider"/>
      <section className="flex-column gap-3">
        <h2>Button System</h2>

        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary">
            Primary Button
          </button>

          <button type="button" className="btn btn-secondary">
            Secondary Button
          </button>

          <button 
          type="button"
          className="btn btn-primary"
          disabled>
            Disabled Button
          </button>
        </div>
      </section>
      <hr className="divider" />

      <section className="flex-column gap-3">
        <h2>Input System</h2>

        <label htmlFor="demo-input">
          Sample text
        </label>

        <input
          id="demo-input"
          type="text"
          className="input"
          placeholder="Enter sample text"
        />
      </section>

      <hr className="divider" />

      <section className="flex-column gap-3">
        <h2>Theme System</h2>

        <p>
          Current theme: {theme}
        </p>

        <p className="text-secondary">
          Global CSS and design system are ready for testing.
        </p>
      </section>
    </main>
  );
}
export default App;

