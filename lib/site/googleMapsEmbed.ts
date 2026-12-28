/** Direct Google Maps embed (avoids maps.google.com redirect). */
export function googleMapsEmbedSrc(query: string, zoom = 15): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}