/** Direct Google Maps embed (avoids maps.google.com redirect). */
export function googleMapsEmbedSrc(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}