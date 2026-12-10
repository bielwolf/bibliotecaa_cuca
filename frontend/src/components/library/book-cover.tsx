import { useState } from "react";

interface BookCoverProps {
  title: string;
  author: string;
  isbn: string | null | undefined;
  className: string;
}

export function BookCover({ title, author, isbn, className }: BookCoverProps) {
  const cleanIsbn = isbn?.replace(/[-\s]/g, "");
  const imageUrl = cleanIsbn
    ? `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(cleanIsbn)}-L.jpg?default=false`
    : undefined;
  const [failedUrl, setFailedUrl] = useState<string>();
  const hasImage = imageUrl && failedUrl !== imageUrl;

  return (
    <div
      className={`${className}${hasImage ? "" : " book-cover-fallback"}`}
      role="img"
      aria-label={`Capa de ${title} por ${author}`}
    >
      {hasImage ? (
        <img
          className="book-cover-image"
          src={imageUrl}
          alt=""
          aria-hidden="true"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <>
          <span>{title}</span>
          <small>{author}</small>
        </>
      )}
    </div>
  );
}
