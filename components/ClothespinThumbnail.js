import Image from "next/image";
import pinStyles from "@/styles/clothespin.module.css";

/**
 * Single thumbnail clipped to the clothesline with deterministic tilt.
 * @param {{ item: { id: string, thumbnailUrl: string, type: string, rotation: number, prompt?: string } }} props
 */
export default function ClothespinThumbnail({ item }) {
  return (
    <div
      className={pinStyles.thumbnailWrap}
      style={{ transform: `rotate(${item.rotation}deg)` }}
    >
      <span className={pinStyles.pegIcon} aria-hidden="true" />
      <div className={pinStyles.thumbImage}>
        <Image
          src={item.thumbnailUrl}
          alt={item.prompt ? `Past exposure: ${item.prompt}` : "Past exposure on the line"}
          fill
          sizes="80px"
          className="object-cover"
        />
        {item.type === "video" && (
          <span
            className="absolute bottom-0.5 right-0.5 bg-darkroom-bg/80 text-cream-text text-[0.5rem] px-1 rounded font-sans"
            aria-label="Motion exposure"
          >
            ▶
          </span>
        )}
      </div>
    </div>
  );
}
