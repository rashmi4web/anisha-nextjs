"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { publicFileUrl } from "@/lib/public-file";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

type BookItem = {
  id: number;
  title: string;
  eisbn: string;
  imagePath: string | null;
};

export default function BookRail({
  title,
  books,
}: {
  title: string;
  books: BookItem[];
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  function scrollBy(px: number) {
    wrapRef.current?.scrollBy({ left: px, behavior: "smooth" });
  }

  if (!books.length) return null;

  return (
    <section className="container pb-m">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 m-0">{title}</h2>
        <div className="d-flex gap-2">
          <button className="" onClick={() => scrollBy(-700)} aria-label="Left">
            <img src="/website/arrow_back.svg" alt="" />
          </button>
          <button className="" onClick={() => scrollBy(700)} aria-label="Right">
            <img src="/website/arrow_forward.svg" alt="" />
          </button>
        </div>
      </div>

      <div
        ref={wrapRef}
        className="d-flex gap-4 overflow-hidden py-12 pb-0"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {books.map((b) => (
          <div
            key={b.id}
            className="mx-auto mb-3"
            style={{
              width: 180,
              minWidth: 180,
              scrollSnapAlign: "start",
            }}
          >
            <div className="bookthumb rounded overflow-hidden">
              {b.imagePath ? (
                <img
                  src={publicFileUrl(b.imagePath)}
                  alt={b.title}
                  className="mx-auto"
                  height={'270'}
                  width={'100%'}
                />
              ) : (
                <div className="d-flex align-items-center justify-content-center small text-muted">
                  No Image
                </div>
              )}
            </div>

            <div className="booktitle flex items-center justify-center gap-2" title={b.title}>
              <p className="text-sm font-semibold line-clamp-2">
                {b.title.length > 45 ? b.title.slice(0, 45) + "..." : b.title}
              </p>
            
              <Link href={`/info/${encodeURIComponent(b.eisbn)}`} aria-label="View">
                <Image
                    src="/website/arrow-btn.png"
                    alt="View Book"
                    width={20}
                    height={20}
                  />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
