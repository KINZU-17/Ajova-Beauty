export function directionsUrl(map) {
  return `https://www.google.com/maps/dir/?api=1&destination=${map.lat}%2C${map.lng}`;
}

export function mapEmbedUrl(map) {
  return `https://maps.google.com/maps?q=${map.lat},${map.lng}&z=16&output=embed`;
}

export function whatsappUrl(phone, message) {
  return `https://wa.me/${phone.wa}?text=${encodeURIComponent(message)}`;
}
