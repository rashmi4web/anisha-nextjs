import { publicFileUrl } from "@/lib/public-file";

export default function HomeSlider({
  slides,
}: {
  slides: { id: number; imagePath: string; sortOrder: number }[];
}) {
  if (!slides.length) return null;

  return (
    <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide-to={idx}
            className={idx === 0 ? "active" : ""}
            aria-current={idx === 0 ? "true" : undefined}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      <div className="carousel-inner">
        {slides.map((s, idx) => (
          <div key={s.id} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
            {/* Use your streaming route */}
            <img
              src={publicFileUrl(s.imagePath)}
              className="d-block w-100"
              alt="Home slider"
              style={{ maxHeight: 420, objectFit: "cover" }}
            />
          </div>
        ))}
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
