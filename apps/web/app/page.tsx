const books = [
  { title: "The Midnight Library", author: "Matt Haig", rating: 4.2 },
  { title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", rating: 4.4 },
  { title: "Project Hail Mary", author: "Andy Weir", rating: 4.6 },
];

export default function Home() {
  return (
    <main className="page">
      <nav className="nav">
        <strong>Bookly</strong>
        <div className="navLinks">
          <a href="#">Discover</a>
          <a href="#">My Books</a>
          <a href="#">Profile</a>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">YOUR NEXT GREAT READ</p>
        <h1>Discover books worth talking about.</h1>
        <p>Rate, review, track and discover books with a community of readers.</p>
        <div className="search">
          <input placeholder="Search books, authors, ISBN..." />
          <button>Search</button>
        </div>
      </section>

      <section>
        <div className="sectionHeader">
          <h2>Popular this week</h2>
          <a href="#">See all</a>
        </div>
        <div className="grid">
          {books.map((book) => (
            <article className="card" key={book.title}>
              <div className="cover">{book.title.slice(0, 1)}</div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <div className="rating">★ {book.rating}</div>
              <button className="secondary">Read reviews</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}