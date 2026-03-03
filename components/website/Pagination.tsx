// components/site/Pagination.tsx
export default function Pagination({
  baseUrl,
  page,
  totalPages,
  extraQuery = "",
}: {
  baseUrl: string;            // e.g. "/books" or "/subject/math"
  page: number;
  totalPages: number;
  extraQuery?: string;        // e.g. "&q=abc"
}) {
  if (totalPages <= 1) return null;

  const windowSize = 10;
  let start = Math.max(1, page - 4);
  let end = start + windowSize - 1;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - windowSize + 1);
  }

  const mk = (p: number) => `${baseUrl}?page=${p}${extraQuery}`;

  return (
    <nav>
      <ul className="pagination pagination-sm justify-content-end mb-0 flex-wrap">
        <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
          <a className="page-link" href={mk(page - 1)}>Previous</a>
        </li>

        {Array.from({ length: end - start + 1 }).map((_, idx) => {
          const p = start + idx;
          return (
            <li key={p} className={`page-item ${p === page ? "active" : ""}`}>
              <a className="page-link" href={mk(p)}>{p}</a>
            </li>
          );
        })}

        <li className={`page-item ${page >= totalPages ? "disabled" : ""}`}>
          <a className="page-link" href={mk(page + 1)}>Next</a>
        </li>
      </ul>
    </nav>
  );
}
