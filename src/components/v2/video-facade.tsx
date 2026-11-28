"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { track } from "@/lib/track";

/**
 * Nhúng video Facebook theo kiểu "bấm mới tải": trước khi khách bấm, trang
 * KHÔNG tải gì từ Facebook (nhanh hơn, không gắn cookie bên thứ ba).
 */
export default function VideoFacade({
  embed,
  url,
  poster,
  title,
}: {
  embed: string;
  url: string;
  poster: string;
  title: string;
}) {
  const [on, setOn] = useState(false);
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-block border border-line bg-black">
        {on ? (
          <iframe
            src={embed}
            title={title}
            className="absolute inset-0 size-full"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setOn(true);
              track("cta_click", { label: "Phát video ra mắt ĐỖ MI" });
            }}
            className="group absolute inset-0 cursor-pointer"
            aria-label={`Phát ${title}`}
          >
            <Image src={poster} alt="" fill sizes="360px" className="object-cover object-top opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-brand-ink shadow-lg transition-transform group-hover:scale-110">
              <Play size={26} fill="currentColor" aria-hidden />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 text-left text-sm font-semibold text-white">{title}</span>
          </button>
        )}
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center text-xs text-fg-dim underline-offset-4 hover:underline">
        Xem trên Facebook
      </a>
    </div>
  );
}
