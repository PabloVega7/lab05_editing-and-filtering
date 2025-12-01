export default function Modal({ isOpen, onClose, onSubmit, bookToEdit }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const bookData = {
      title: formData.get("title"),
      author: formData.get("author"),
      url: formData.get("url"),
    };
    onSubmit(bookData);
    e.target.reset();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{bookToEdit ? "Edit Book" : "Add New Book"}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__field">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" defaultValue={bookToEdit?.title || ""} />
          </div>
          <div className="modal__field">
            <label htmlFor="author">Author</label>
            <input type="text" id="author" name="author" defaultValue={bookToEdit?.author || ""} />
          </div>
          <div className="modal__field">
            <label htmlFor="url">URL</label>
            <input type="url" id="url" name="url" defaultValue={bookToEdit?.url || ""} />
          </div>
          <div className="modal__actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">{bookToEdit ? "Update Book" : "Add Book"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

