import Header from "./components/Header";
const resources = [
  { id: 1, title: "MDN JavaScript Guide", url: "https://developer.mozilla.org", tag: "learning" },
  { id: 2, title: "Coolors", url: "https://coolors.co", tag: "design" },
  { id: 3, title: "Figma", url: "https://figma.com", tag: "design" },
  { id: 4, title: "React docs", url: "https://react.dev", tag: "learning" },
];

function App() {
  const designResources = resources.filter((r) => r.tag === "design");

  return (
    <main>
      <Header title="Arkhe" subtitle="The very source of everything" />

      <h2>All resources ({resources.length})</h2>
      <ul>
        {resources.map((r) => (
          <li key={r.id}>
            <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> · {r.tag}
          </li>
        ))}
      </ul>

      <h2>Design only</h2>
      <ul>
        {designResources.map((r) => (
          <li key={r.id}>{r.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;