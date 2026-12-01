import Header from "./components/Header";
import ResourceCard from "./components/ResourceCard";
import "./App.css";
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
      <div className="card-list">
  {resources.map((r) => (
    <ResourceCard key={r.id} resource={r} />
  ))}
</div>

      <h2>Design only</h2>
      <div className="card-list">
  {designResources.map((r) => (
    <ResourceCard key={r.id} resource={r} />
  ))}
</div>
    </main>
  );
}

export default App;