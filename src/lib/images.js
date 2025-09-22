export function getImageUrlFromName(name, seed) {
  const query = (name || 'technology').toString().trim() || 'technology';
  const encoded = encodeURIComponent(query);
  const sig = encodeURIComponent(String(seed ?? Math.random()).slice(0, 12));
  // Use Unsplash Source for quick, license-friendly themed images
  return `https://source.unsplash.com/480x320/?${encoded}&sig=${sig}`;
}

export function buildImageQueryFromObject(objectLike) {
  if (!objectLike) return 'technology';
  const { name, data } = objectLike;
  const terms = [];
  if (name && typeof name === 'string') terms.push(name);
  const d = data && typeof data === 'object' ? data : {};
  const maybeFields = ['category', 'type', 'brand', 'model', 'device', 'product', 'color'];
  for (const key of maybeFields) {
    const val = d[key];
    if (typeof val === 'string') terms.push(val);
  }
  // Add all string values but short and meaningful only
  Object.values(d).forEach((v) => {
    if (typeof v === 'string' && v.length >= 3 && v.length <= 24) terms.push(v);
  });
  const query = terms.join(' ').trim() || 'technology';
  return query;
}


