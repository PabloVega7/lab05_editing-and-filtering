export default function BookCard({ book, isSelected, onClick }) {
  const { title, author, url, image, price, isbn13 } = book;
  // For new books: url is the cover image. For existing books: image is the cover, url is details link
  const coverImage = author ? url : image;
  const detailsUrl = isbn13 ? `https://itbook.store/books/${isbn13}` : (author ? url : "#");

  const handleCardClick = () => {
    onClick();
  };

  return (
    // force the "loaded" state so the body is visible
    <article
      className={`card is-loaded ${isSelected ? "selected" : ""}`}
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}>
      <div className="card__media">
        <img src={coverImage} alt={title} />
      </div>

      <div className="card__body">
        <h2 className="card__title" title={title}>
          {title}
        </h2>
        {/* Show author if available, otherwise show price for existing books */}
        <p className="card__meta">{author || price}</p>
      </div>

      {isbn13 && (
        <a
          className="card__link"
          href={detailsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}>
          View details
        </a>
      )}
    </article>
  );
}
