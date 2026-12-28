/**
 * Restaurants and tours for the moving strip. All of them are in the app's
 * catalogue. Natural places (beaches, rivers) don't go here.
 *
 * `photo` must be a real photo of that place, with its credit in credits.json.
 * No stock photos. No photo yet means the place waits until it has one.
 * `blur` is a tiny copy shown while the photo loads.
 */
export interface Place {
  name: string;
  kind: { en: string; es: string };
  town: { en: string; es: string };
  photo: string;
  blur: string;
}

export const places: Place[] = [
  { name: "Barrachina", kind: { en: "Restaurant", es: "Restaurante" }, town: { en: "Old San Juan", es: "Viejo San Juan" }, photo: "/photos/barrachina-1.webp", blur: "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoMABAAA4BaJZACdAD0DgaALjgA/mRrKdRulUFsQIup7Yh7klXI2yKfhbx3YYqUbKtmUQBefdaVkF/aYUkoWT2i1IuZCK4VH6fqgAAA" },
  { name: "Casa Bacardí", kind: { en: "Rum tour", es: "Tour de ron" }, town: { en: "Cataño", es: "Cataño" }, photo: "/photos/casa-bacardi-1.webp", blur: "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoQAAwAA4BaJQBOgCHusS8JAgAA/gV2OktX2xrW6KsBvf9csL4MDR05WPNgfm2I2B8kEjh6KOMy2jd7KNIrWpOwPGqyAAAA" },
  { name: "Toro Verde", kind: { en: "Zip line tour", es: "Tour de zip line" }, town: { en: "Orocovis", es: "Orocovis" }, photo: "/photos/toro-verde-adventure-park-1.webp", blur: "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoQAAsAA4BaJQBYdiKV2EltAAD82XEFWm/D43WmoYm1wbWnnJ7iWZt9LE7WxYgAAAA=" },
  { name: "Castillo Serrallés", kind: { en: "Mansion tour", es: "Tour de la mansión" }, town: { en: "Ponce", es: "Ponce" }, photo: "/photos/museo-castillo-serralles-1.webp", blur: "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoQAAwAA4BaJagCdAEQTv0c0XAA/uqGA23CBa83QKEYmI1MgpTxJRIpU/Y5mqcsqtGJmpMqgY9C+aCPwQ4EyAYvTuw59DzUYsIAAA==" },
  { name: "Hacienda Buena Vista", kind: { en: "Coffee farm tour", es: "Tour de café" }, town: { en: "Ponce", es: "Ponce" }, photo: "/photos/hacienda-buena-vista-1.webp", blur: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAAAwAgCdASoQAAwAA4BaJZQCw7Dp5/Kba7vYAAD+6VSyOBdP3ZSqKM8VIGNccWN02HtjJvICTItYUrmmDxxByG+pNYWlcCVNuVfKLY/GshHxDa7As/PaCAAA" },
  { name: "Hacienda Lealtad", kind: { en: "Coffee farm tour", es: "Tour de café" }, town: { en: "Lares", es: "Lares" }, photo: "/photos/hacienda-lealtad-1.webp", blur: "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoQAAwAA4BaJYwCdADDtSyVXQAA/WqH4xLmGokEta8R0//tFqVuhKNr7aYSuY9piqs1a/sSeevjtdPpnPvvn7BdR3ohfgcp5aJugAAA" },
];
