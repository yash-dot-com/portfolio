import Image, { type StaticImageData } from "next/image";
export function ProjectScreenshots({
  images,
}: {
  images: { image: StaticImageData; alt: string; caption: string }[];
}) {
  return (
    <div className="project-screenshots">
      {images.map((item) => (
        <figure key={item.image.src}>
          <a
            href={item.image.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size image: ${item.alt}`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              sizes="(max-width: 760px) 100vw, 540px"
              placeholder="blur"
            />
          </a>
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
