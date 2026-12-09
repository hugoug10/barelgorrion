// Enlaces cortos de descarga de la app (redes y carteles): /ios → App Store, /android → Google Play,
// /descargar → la tienda del móvil que lo abre (si no se sabe, la página /app/probar/).
const APP_STORE = 'https://apps.apple.com/es/app/id6832993375';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.barelgorrion.app';
const redirigir = (url) => new Response(null, { status: 302, headers: { Location: url, 'Cache-Control': 'no-store' } });

export const onRequestGet = () => redirigir(GOOGLE_PLAY);
