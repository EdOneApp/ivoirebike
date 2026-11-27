/**
 * Médias externes (licences libres pour usage commercial)
 * - Photos : Unsplash (https://unsplash.com/license) — usage commercial autorisé, attribution non obligatoire.
 * - Vidéos : Pexels (https://www.pexels.com/license/) — usage commercial autorisé, attribution non obligatoire.
 *
 * Par défaut les fichiers sont chargés depuis leur CDN d'origine.
 * Lancez `npm run media:download` pour les rapatrier dans /public/media,
 * puis définissez NEXT_PUBLIC_LOCAL_MEDIA=1 dans .env.local pour les servir en local.
 */
const LOCAL = process.env.NEXT_PUBLIC_LOCAL_MEDIA === "1";

export function photo(id: string, w = 1600) {
  return LOCAL
    ? `/media/photos/${id}.jpg`
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export const VIDEOS = {
  pov: {
    id: "4606791",
    src: "https://videos.pexels.com/video-files/4606791/4606791-uhd_2560_1440_24fps.mp4",
    page: "https://www.pexels.com/video/person-riding-a-motorcycle-on-roads-4606791/",
  },
  bike: {
    id: "3936775",
    src: "https://videos.pexels.com/video-files/3936775/3936775-hd_1920_1080_25fps.mp4",
    page: "https://www.pexels.com/video/bike-motorbike-triumph-broll-3936775/",
  },
  leather: {
    id: "4922672",
    src: "https://videos.pexels.com/video-files/4922672/4922672-hd_1920_1080_30fps.mp4",
    page: "https://www.pexels.com/video/a-person-in-a-leather-jacket-riding-a-motorbike-4922672/",
  },
  walk: {
    id: "9606662",
    src: "https://videos.pexels.com/video-files/9606662/9606662-uhd_2560_1440_25fps.mp4",
    page: "https://www.pexels.com/video/man-walking-towards-his-big-bike-9606662/",
  },
  stunts: {
    id: "9606708",
    src: "https://videos.pexels.com/video-files/9606708/9606708-uhd_2560_1440_25fps.mp4",
    page: "https://www.pexels.com/video/bikers-doing-stunts-on-the-street-9606708/",
  },
} as const;

export type VideoKey = keyof typeof VIDEOS;

export function video(key: VideoKey) {
  return LOCAL ? `/media/videos/${VIDEOS[key].id}.mp4` : VIDEOS[key].src;
}

/** Photos d'ambiance (Unsplash) */
export const PH = {
  night: "photo-1552306062-29a5560e1c31",
  starryRed: "photo-1589635076932-d3e65ddbb7f6",
  nightStreet: "photo-1720401110107-bc052557f613",
  cityRide: "photo-1634015190736-3cecd58f89fe",
  rowBikes: "photo-1673764845261-3b92371ce8be",
  crowdNight: "photo-1783376751842-bbca196195c5",
  abidjan: "photo-1648770664367-54d43741edf1",
  womanRide: "photo-1610643120476-b458f324527c",
  womanHelmet: "photo-1683192001283-8a06e60c3226",
  womanGreen: "photo-1683192001282-b724448ce200",
  womanJacket: "photo-1761747439833-9ab9e385dfc5",
  manJacket: "photo-1611004061243-b8cd8c3fc7ba",
  manRide: "photo-1606927131353-c0ad17d60b56",
  redSuit: "photo-1627407811811-56b02ac2493f",
  mechanic1: "photo-1636761358757-0a616eb9e17e",
  mechanic2: "photo-1623220988124-bcd1bad9a408",
  mechanicWrench: "photo-1636761358954-cebc0e5dfebb",
  tire: "photo-1674006597225-26515c7f9ffc",
  womanRepair: "photo-1534637950656-9e6753b6da6b",
  garage: "photo-1604260324056-45f7c778754a",
  showroomRed: "photo-1785615170406-fba3182ee783",
  showroomFront: "photo-1769539228472-2fc9eea190e8",
  handlebar: "photo-1558899412-db4a281fa0ed",
  helmetWipe: "photo-1578474005126-89909099fed6",
  sunset: "photo-1636989098361-c5dfcf3acdde",
  mountains: "photo-1596687760372-4c0d266059a7",
  dirtJump: "photo-1517258307935-9764dad5d7de",
};
