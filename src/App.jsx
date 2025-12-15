function App() {
  return (
    <div className="app">
      <header className="top-bar">
        <span className="font">Sans Serif</span>
        <div className="theme-switch" />
      </header>

      <div className="search">
        <input
          className="search-input"
          defaultValue="keyboard"
          placeholder="keyboard"
        />
      </div>

      <main className="content">
        <div className="title-row">
          <div>
            <h1 className="word">keyboard</h1>
            <p className="phonetic">/ˈkiːbɔːd/</p>
          </div>
          <button className="play-btn">▶</button>
        </div>

        <section className="block">
          <h3 className="part">noun</h3>
          <p className="label">Meaning</p>
          <ul>
            <li>
              (etc.) A set of keys used to operate a typewriter, computer etc.
            </li>
            <li>
              A component of many instruments including the piano, organ and
              harpsichord consisting of usually black and white keys that cause
              different tones to be produced when struck.
            </li>
            <li>
              A device with keys of a musical keyboard, used to control
              electronic sound-producing devices which may be built into or
              separate from the keyboard device.
            </li>
          </ul>

          <div className="synonyms">
            <span>Synonyms</span>
            <a href="#">electronic keyboard</a>
          </div>
        </section>

        <section className="block">
          <h3 className="part">verb</h3>
          <p className="label">Meaning</p>
          <ul>
            <li>
              To type on a computer keyboard.
              <blockquote>
                “Keyboarding is the part of this job I hate the most.”
              </blockquote>
            </li>
          </ul>
        </section>

        <footer className="source">
          Source{" "}
          <a
            href="https://en.wiktionary.org/wiki/keyboard"
            target="_blank"
            rel="noreferrer"
          >
            https://en.wiktionary.org/wiki/keyboard
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;
