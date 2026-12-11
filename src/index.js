import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import masterData from "./masterData";

function App() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  function handleSearch(value) {
    setSearch(value);
    setSelectedId(null);
  }

  function handleSelectEntry(id) {
    setSelectedId(id);
    setSearch("");
  }

  return (
    <div>
      <TitleSection />
      <SearchBar search={search} onSetSearch={handleSearch} />
      <CardGrid
        search={search}
        selectedId={selectedId}
        onSelectEntry={handleSelectEntry}
      />
    </div>
  );
}

function TitleSection() {
  return (
    <div>
      <h1>The Twelve Olympians</h1>
      <h2>
        I'm László, the developer behind The Twelve Olympians. This passion
        project was created to help people discover the fascinating world of
        Greek mythology.
      </h2>
    </div>
  );
}

function SearchBar({ search, onSetSearch }) {
  return (
    <input
      type="search"
      value={search}
      className="search-bar"
      placeholder="Search for a god, hero or mythical character..."
      maxLength={40}
      aria-label="Search Greek mythology"
      onChange={(e) => onSetSearch(e.target.value)}
    />
  );
}

function CardGrid({ search, selectedId, onSelectEntry }) {
  const filteredEntries = masterData.filter((item) =>
    selectedId !== null
      ? item.id === selectedId
      : item.name.toLowerCase() === search.toLowerCase(),
  );

  return (
    <div className="entries-grid">
      {filteredEntries.map((item) => (
        <Card entry={item} key={item.id} onSelectEntry={onSelectEntry} />
      ))}
    </div>
  );
}

function Card({ entry, onSelectEntry }) {
  const { image, name, category, title, description, relatedEntries } = entry;

  return (
    <article className="entry-card">
      <img className="entry-image" src={image} alt={name} loading="lazy" />

      <div className="entry-content">
        <div className="entry-heading">
          <p className="entry-name">{name}</p>
          <p className="entry-category">{category}</p>
        </div>

        <p className="entry-title">{title}</p>

        <p className="entry-description">{description}</p>

        <div className="entry-related">
          <p className="entry-related-title">Associated with</p>

          <div className="entry-related-list">
            {relatedEntries.map((id) => {
              const relatedEntry = masterData.find((item) => item.id === id);

              if (!relatedEntry) return null;

              return (
                <button
                  type="button"
                  className="entry-related-item"
                  onClick={() => onSelectEntry(id)}
                  key={id}
                >
                  {relatedEntry.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
