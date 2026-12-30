/** Google Maps iframe `src` for office location embeds (contact, about, team, home). */
export function googleMapsEmbedSrc(query: string, zoom = 15): string {
  const key =
    process.env.GOOGLE_MAPS_EMBED_API_KEY?.trim() ??
    process.env.GOOGLE_MAPS_API_KEY?.trim() ??
    process.env.GOOGLE_PLACES_API_KEY?.trim();

  if (key) {
    const params = new URLSearchParams({
      key,
      q: query,
      zoom: String(zoom),
    });
    return `https://www.google.com/maps/embed/v1/place?${params}`;
  }

  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}