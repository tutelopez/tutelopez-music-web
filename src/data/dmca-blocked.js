// Recursos retirados por el aviso DMCA de That Worship Sound (Abel Mendoza Productions LLC, 06/11/2026).
// Estos productos no son de TuteLopez Music y no se pueden publicar, aunque sigan en Sanity.
// Toda consulta de recursos (web y bots de Telegram) usa RESOURCE_FILTER en lugar de `_type == "resource"`.

export const BLOCKED_RESOURCE_SLUGS = [
  'worship-essentials-3-para-mainstage-gratis',
  'worship-guitar-essentials-para-mac-dmg-procesador-de-guitarra-para-mainstage-gratis',
  'bass-essentials-3-para-mainstage-plantilla-de-bajos-worship-gratis',
  'retro-synths-vol-1-para-mainstage-sonidos-de-sintetizador-ochenteros-gratis',
  'sanctuary-pianos-plantilla-y-patches-para-mainstage',
];

// Nombres de los productos reclamados: también se ocultan si aparecen con otro slug.
export const BLOCKED_TITLE_TERMS = [
  'Worship Essentials',
  'Guitar Essentials',
  'Bass Essentials',
  'Retro Synths',
  'Sanctuary Pianos',
  'That Worship Sound',
];

const slugList = BLOCKED_RESOURCE_SLUGS.map((s) => JSON.stringify(s)).join(', ');
const titleChecks = BLOCKED_TITLE_TERMS.map((t) => `title match ${JSON.stringify(t)}`).join(' || ');

export const RESOURCE_FILTER =
  `_type == "resource" && !(slug.current in [${slugList}]) && !(${titleChecks})`;
