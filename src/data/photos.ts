const image = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

const photo = (id: string, alt: string) => ({
  src: image(id, 1200),
  wide: image(id, 2000),
  alt,
});

export const photos = {
  hero: {
    src: image("photo-1748279944004-f1d733dc711b", 2000),
    wide: image("photo-1748279944004-f1d733dc711b", 2000),
    alt: "Lisbon at sunset, with red roofs, a dome and the river",
  },
  office: photo("photo-1634135000427-3aef28e61a24", "A view of the water from a building"),
  facade: photo("photo-1754304961742-01e4b08e51b9", "A tiled facade with windows and balconies"),
  rooftops: photo("photo-1778097925469-4f7c7a65c784", "A sunny cityscape of white buildings and red roofs"),
  porto: photo("photo-1722095202220-8bb3b7d3c9f4", "The Douro in Porto, with buildings on the hill"),
  coast: {
    src: image("photo-1731445142996-b2cf9b6a7e24", 2000),
    wide: image("photo-1731445142996-b2cf9b6a7e24", 2000),
    alt: "A beach with rocks and the sea",
  },
  cascais: photo("photo-1587973878097-ef3aabd5eeaa", "Boats and buildings along the seafront"),
  tram: photo("photo-1585208798174-6cedd86e019a", "A yellow tram on a street in Lisbon"),
  building: photo("photo-1697813586196-aa251d154f58", "A tall building with statues along the front"),
  sintra: photo("photo-1778653738056-fb3af10a840f", "A palace on a wooded cliff"),
} as const;
