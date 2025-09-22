import { useMemo, useState } from "react";
import { buildImageQueryFromObject } from "../lib/images";

function buildSources(name, seed, objectLike) {
  const query = buildImageQueryFromObject(objectLike) || (name || "technology");
  const encoded = encodeURIComponent(query);
  const sig = encodeURIComponent(String(seed ?? Math.random()).slice(0, 12));
  return [
    // Unsplash Source (simple query)
    `https://source.unsplash.com/480x320/?${encoded}&sig=${sig}`,
    // Picsum with deterministic seed
    `https://picsum.photos/seed/${sig}/480/320`,
    // LoremFlickr with lock for deterministic results
    `https://loremflickr.com/480/320/${encoded}?lock=${sig}`,
  ];
}

export default function SmartImage({ name, seed, alt, className, objectLike }) {
  const sources = useMemo(() => buildSources(name, seed, objectLike), [name, seed, objectLike]);
  const [index, setIndex] = useState(0);

  const onError = () => {
    setIndex((prev) => (prev + 1 < sources.length ? prev + 1 : prev));
  };

  return (
    <img
      src={sources[index]}
      alt={alt || name || "image"}
      className={className}
      loading="lazy"
      onError={onError}
    />
  );
}


