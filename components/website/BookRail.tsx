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

  if (!books.length) return null;

  return (
    <section className="max-w-7xl mx-auto">
      <div className="text-center">
        <h2 className="text-lg font-semibold uppercase tracking-wide">{title}</h2>
      </div>
      <Swiper
        className="py-12 new-releases-swiper"
        modules={[Autoplay, Navigation]}
        loop={true}
        spaceBetween={24}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        speed={700}
        navigation={true}
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
      >

      {books.map((b) => (

        <SwiperSlide key={b.id} className="mt-20">

          <div style={{ width: 180 }}>

            <div className="bookthumb rounded overflow-hidden">

              {b.imagePath ? (
                <img
                  src={publicFileUrl(b.imagePath)}
                  alt={b.title}
                  height="270"
                  width="100%"
                />
              ) : (
                <div>No Image</div>
              )}

            </div>

            <div className="booktitle">

              <p className="text-sm font-semibold">
                {b.title}
              </p>

              <Link href={`/info/${encodeURIComponent(b.eisbn)}`}>
                <Image
                  src="/website/arrow-btn.png"
                  alt="View"
                  width={20}
                  height={20}
                />
              </Link>

            </div>
          </div>
        </SwiperSlide>

      ))}

    </Swiper>

  </section>
  );
}
