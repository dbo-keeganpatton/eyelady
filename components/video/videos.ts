export type Video = { id: string; title: string }

export const VIDEOS: Video[] = [
  { id: "A5RKxrDZgUk", title: "Warm One" },
  { id: "gCOmhfpXihY", title: "Shelter" },
  { id: "fUikjgcU45o", title: "Gravitational Constant" },
  { id: "gJ-5AKhg8H8", title: "Silhouette" },
  { id: "T3oKkXxzBRw", title: "Placebo" },
  { id: "PrweKou1MAM", title: "Smother" },
  { id: "STQA2YrjXIw", title: "Idle" },
  { id: "FxSVIwhdsGM", title: "God Bless Cowgirls" },
  { id: "VhZp1u0RiS0", title: "Time Well Wasted" },
  { id: "VCPeCftPmkw", title: "Hit Piece" },
  { id: "8d6eC8f6v64", title: "Internet Friends" },
  { id: "j_tOKrtiWtI", title: "Capture Party" },
]

export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
