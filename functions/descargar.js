// Enlaces cortos de descarga de la app (redes y carteles): /ios → App Store, /android → Google Play,
// /descargar → la tienda del móvil que lo abre (si no se sabe, la página /app/probar/).
const APP_STORE = 'https://apps.apple.com/es/app/id6832993375';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.barelgorrion.app';
const redirigir = (url) => new Response(null, { status: 302, headers: { Location: url, 'Cache-Control': 'no-store' } });

export function onRequestGet({ request }) {
  const ua = request.headers.get('User-Agent') || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return redirigir(APP_STORE);
  if (/Android/i.test(ua)) return redirigir(GOOGLE_PLAY);
  return redirigir(new URL('/app/probar/', request.url).toString());
}
