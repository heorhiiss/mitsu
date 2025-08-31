const mapping = {
  providerName: "string",
  providerId: "string",
  providerUrl: "string",
};

const genre = {
  name: "string",
  id: "string",
};

const studio = {
  mal_id: "number",
  name: "string",
};

const GENERAL_IDS = {
  imdbId: "string",
  ytsId: "number",
  malId: "number",
};

const title = {
  title: "",
  language: "",
};

const media = {
  id: "number (auto increment)",
  type: "MOVIE|ANIME|SERIES",
  format: "MOVIE|TV",
  title: "Your Name.", // ? maybe new table for titles
  slug: "your-name-2016",
  year: 2016,
  score: 8.4,
  rating: "PG-13 - Teens 13 or older",
  runtime: 106,
  popularity: 11,
  genres: ["Action", "Animation", "Drama", "Fantasy", "Romance"],
  description:
    "Mitsuha is the daughter of the mayor of a small mountain town. She's a straightforward high school girl who lives with her sister and her grandmother and has no qualms about letting it be known that she's uninterested in Shinto rituals or helping her father's electoral campaign. Instead she dreams of leaving the boring town and trying her luck in Tokyo. Taki is a high school boy in Tokyo who works part-time in an Italian restaurant and aspires to become an architect or an artist. Every night he has a strange dream where he becomes...a high school girl in a small mountain town.—Happy_Evil_Dude",
  descriptionFull:
    "Mitsuha is the daughter of the mayor of a small mountain town. She's a straightforward high school girl who lives with her sister and her grandmother and has no qualms about letting it be known that she's uninterested in Shinto rituals or helping her father's electoral campaign. Instead she dreams of leaving the boring town and trying her luck in Tokyo. Taki is a high school boy in Tokyo who works part-time in an Italian restaurant and aspires to become an architect or an artist. Every night he has a strange dream where he becomes...a high school girl in a small mountain town.—Happy_Evil_Dude",
  ytTrailerId: "o4-URMnBOPU",
  language: "ja",
  episodes: 1,
  airing: false,
  status: "Finished Airing",
  airedFrom: "date",
  airedTo: "date",
  season: "spring",
  background:
    "Kimi no Na wa. won the LAFCA Animation Award in 2016 and the Best Animated Film in 2017 by Mainichi Film Awards. It also won the Grand Prize Award on the 20th Japan Media Arts Festival.",
  banner: "https://yts.mx/assets/images/movies/your_name_2016/background.jpg",
  smallPoster: "https://yts.mx/assets/images/movies/your_name_2016/small-cover.jpg",
  mediumPoster: "https://yts.mx/assets/images/movies/your_name_2016/medium-cover.jpg",
  largePoster: "https://yts.mx/assets/images/movies/your_name_2016/large-cover.jpg",
};

const TYS_MOVIE = {
  id: 7121,
  infoUrl: "https://yts.mx/movies/your-name-2016",
  imdb_code: "tt5311514",
  title: "Your Name.",
  title_english: "Your Name.",
  title_long: "Your Name. (2016)",
  slug: "your-name-2016",
  year: 2016,
  rating: 8.4,
  runtime: 106,
  genres: ["Action", "Animation", "Drama", "Fantasy", "Romance"],
  like_count: 596,
  description_intro:
    "Mitsuha is the daughter of the mayor of a small mountain town. She's a straightforward high school girl who lives with her sister and her grandmother and has no qualms about letting it be known that she's uninterested in Shinto rituals or helping her father's electoral campaign. Instead she dreams of leaving the boring town and trying her luck in Tokyo. Taki is a high school boy in Tokyo who works part-time in an Italian restaurant and aspires to become an architect or an artist. Every night he has a strange dream where he becomes...a high school girl in a small mountain town.—Happy_Evil_Dude",
  description_full:
    "Mitsuha is the daughter of the mayor of a small mountain town. She's a straightforward high school girl who lives with her sister and her grandmother and has no qualms about letting it be known that she's uninterested in Shinto rituals or helping her father's electoral campaign. Instead she dreams of leaving the boring town and trying her luck in Tokyo. Taki is a high school boy in Tokyo who works part-time in an Italian restaurant and aspires to become an architect or an artist. Every night he has a strange dream where he becomes...a high school girl in a small mountain town.—Happy_Evil_Dude",
  yt_trailer_code: "o4-URMnBOPU",
  language: "ja",
  mpa_rating: "",
  background_image: "https://yts.mx/assets/images/movies/your_name_2016/background.jpg",
  background_image_original: "https://yts.mx/assets/images/movies/your_name_2016/background.jpg",
  small_cover_image: "https://yts.mx/assets/images/movies/your_name_2016/small-cover.jpg",
  medium_cover_image: "https://yts.mx/assets/images/movies/your_name_2016/medium-cover.jpg",
  large_cover_image: "https://yts.mx/assets/images/movies/your_name_2016/large-cover.jpg",
};

const ANILIST_MOVIE = {
  id: 32281,
  url: "https://myanimelist.net/anime/32281/Kimi_no_Na_wa",
  images: {
    jpg: {
      image_url: "https://cdn.myanimelist.net/images/anime/5/87048.jpg",
      small_image_url: "https://cdn.myanimelist.net/images/anime/5/87048t.jpg",
      large_image_url: "https://cdn.myanimelist.net/images/anime/5/87048l.jpg",
    },
    webp: {
      image_url: "https://cdn.myanimelist.net/images/anime/5/87048.webp",
      small_image_url: "https://cdn.myanimelist.net/images/anime/5/87048t.webp",
      large_image_url: "https://cdn.myanimelist.net/images/anime/5/87048l.webp",
    },
  },
  trailer: {
    youtube_id: "3KR8_igDs1Y",
    url: "https://www.youtube.com/watch?v=3KR8_igDs1Y",
    embed_url: "https://www.youtube.com/embed/3KR8_igDs1Y?enablejsapi=1&wmode=opaque&autoplay=1",
    images: {
      image_url: "https://img.youtube.com/vi/3KR8_igDs1Y/default.jpg",
      small_image_url: "https://img.youtube.com/vi/3KR8_igDs1Y/sddefault.jpg",
      medium_image_url: "https://img.youtube.com/vi/3KR8_igDs1Y/mqdefault.jpg",
      large_image_url: "https://img.youtube.com/vi/3KR8_igDs1Y/hqdefault.jpg",
      maximum_image_url: "https://img.youtube.com/vi/3KR8_igDs1Y/maxresdefault.jpg",
    },
  },
  approved: true,
  titles: [
    {
      type: "Default",
      title: "Kimi no Na wa.",
    },
    {
      type: "Japanese",
      title: "君の名は。",
    },
    {
      type: "English",
      title: "Your Name.",
    },
    {
      type: "German",
      title: "Your Name.",
    },
    {
      type: "Spanish",
      title: "Your Name.",
    },
    {
      type: "French",
      title: "Your Name.",
    },
  ],
  title: "Kimi no Na wa.",
  title_english: "Your Name.",
  title_japanese: "君の名は。",
  title_synonyms: [],
  type: "Movie",
  source: "Original",
  episodes: 1,
  status: "Finished Airing",
  airing: false,
  aired: {
    from: "2016-08-26T00:00:00+00:00",
    to: null,
    prop: {
      from: {
        day: 26,
        month: 8,
        year: 2016,
      },
      to: {
        day: null,
        month: null,
        year: null,
      },
    },
    string: "Aug 26, 2016",
  },
  duration: "1 hr 46 min",
  rating: "PG-13 - Teens 13 or older",
  score: 8.83,
  scored_by: 2012363,
  rank: 31,
  popularity: 11,
  members: 2918482,
  favorites: 93727,
  synopsis:
    "Mitsuha Miyamizu, a high school girl, yearns to live the life of a boy in the bustling city of Tokyo—a dream that stands in stark contrast to her present life in the countryside. Meanwhile in the city, Taki Tachibana lives a busy life as a high school student while juggling his part-time job and hopes for a future in architecture.\n\nOne day, Mitsuha awakens in a room that is not her own and suddenly finds herself living the dream life in Tokyo—but in Taki's body! Elsewhere, Taki finds himself living Mitsuha's life in the humble countryside. In pursuit of an answer to this strange phenomenon, they begin to search for one another.\n\nKimi no Na wa. revolves around Mitsuha and Taki's actions, which begin to have a dramatic impact on each other's lives, weaving them into a fabric held together by fate and circumstance.\n\n[Written by MAL Rewrite]",
  background:
    "Kimi no Na wa. won the LAFCA Animation Award in 2016 and the Best Animated Film in 2017 by Mainichi Film Awards. It also won the Grand Prize Award on the 20th Japan Media Arts Festival.",
  season: null,
  year: null,
  broadcast: {
    day: null,
    time: null,
    timezone: null,
    string: null,
  },
  producers: [
    {
      mal_id: 245,
      type: "anime",
      name: "TOHO",
      url: "https://myanimelist.net/anime/producer/245/TOHO",
    },
    {
      mal_id: 1294,
      type: "anime",
      name: "Sound Team Don Juan",
      url: "https://myanimelist.net/anime/producer/1294/Sound_Team_Don_Juan",
    },
    {
      mal_id: 1309,
      type: "anime",
      name: "Lawson HMV Entertainment",
      url: "https://myanimelist.net/anime/producer/1309/Lawson_HMV_Entertainment",
    },
    {
      mal_id: 1313,
      type: "anime",
      name: "Amuse",
      url: "https://myanimelist.net/anime/producer/1313/Amuse",
    },
    {
      mal_id: 1501,
      type: "anime",
      name: "JR East Marketing & Communications",
      url: "https://myanimelist.net/anime/producer/1501/JR_East_Marketing___Communications",
    },
    {
      mal_id: 1696,
      type: "anime",
      name: "Kadokawa",
      url: "https://myanimelist.net/anime/producer/1696/Kadokawa",
    },
    {
      mal_id: 1929,
      type: "anime",
      name: "voque ting",
      url: "https://myanimelist.net/anime/producer/1929/voque_ting",
    },
  ],
  licensors: [
    {
      mal_id: 102,
      type: "anime",
      name: "Funimation",
      url: "https://myanimelist.net/anime/producer/102/Funimation",
    },
    {
      mal_id: 595,
      type: "anime",
      name: "NYAV Post",
      url: "https://myanimelist.net/anime/producer/595/NYAV_Post",
    },
  ],
  studios: [
    {
      mal_id: 291,
      type: "anime",
      name: "CoMix Wave Films",
      url: "https://myanimelist.net/anime/producer/291/CoMix_Wave_Films",
    },
  ],
  genres: [
    {
      mal_id: 46,
      type: "anime",
      name: "Award Winning",
      url: "https://myanimelist.net/anime/genre/46/Award_Winning",
    },
    {
      mal_id: 8,
      type: "anime",
      name: "Drama",
      url: "https://myanimelist.net/anime/genre/8/Drama",
    },
  ],
  explicit_genres: [],
  themes: [],
  demographics: [],
};

const ANIME_SERIES = {
  mal_id: 16498,
  url: "https://myanimelist.net/anime/16498/Shingeki_no_Kyojin",
  images: {
    jpg: {
      image_url: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
      small_image_url: "https://cdn.myanimelist.net/images/anime/10/47347t.jpg",
      large_image_url: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
    },
    webp: {
      image_url: "https://cdn.myanimelist.net/images/anime/10/47347.webp",
      small_image_url: "https://cdn.myanimelist.net/images/anime/10/47347t.webp",
      large_image_url: "https://cdn.myanimelist.net/images/anime/10/47347l.webp",
    },
  },
  trailer: {
    youtube_id: "LHtdKWJdif4",
    url: "https://www.youtube.com/watch?v=LHtdKWJdif4",
    embed_url: "https://www.youtube.com/embed/LHtdKWJdif4?enablejsapi=1&wmode=opaque&autoplay=1",
    images: {
      image_url: "https://img.youtube.com/vi/LHtdKWJdif4/default.jpg",
      small_image_url: "https://img.youtube.com/vi/LHtdKWJdif4/sddefault.jpg",
      medium_image_url: "https://img.youtube.com/vi/LHtdKWJdif4/mqdefault.jpg",
      large_image_url: "https://img.youtube.com/vi/LHtdKWJdif4/hqdefault.jpg",
      maximum_image_url: "https://img.youtube.com/vi/LHtdKWJdif4/maxresdefault.jpg",
    },
  },
  approved: true,
  titles: [
    {
      type: "Default",
      title: "Shingeki no Kyojin",
    },
    {
      type: "Synonym",
      title: "AoT",
    },
    {
      type: "Synonym",
      title: "SnK",
    },
    {
      type: "Japanese",
      title: "進撃の巨人",
    },
    {
      type: "English",
      title: "Attack on Titan",
    },
    {
      type: "German",
      title: "Attack on Titan",
    },
    {
      type: "Spanish",
      title: "Ataque a los Titanes",
    },
    {
      type: "French",
      title: "L'Attaque des Titans",
    },
  ],
  title: "Shingeki no Kyojin",
  title_english: "Attack on Titan",
  title_japanese: "進撃の巨人",
  title_synonyms: ["AoT", "SnK"],
  type: "TV",
  source: "Manga",
  episodes: 25,
  status: "Finished Airing",
  airing: false,
  aired: {
    from: "2013-04-07T00:00:00+00:00",
    to: "2013-09-29T00:00:00+00:00",
    prop: {
      from: {
        day: 7,
        month: 4,
        year: 2013,
      },
      to: {
        day: 29,
        month: 9,
        year: 2013,
      },
    },
    string: "Apr 7, 2013 to Sep 29, 2013",
  },
  duration: "24 min per ep",
  rating: "R - 17+ (violence & profanity)",
  score: 8.56,
  scored_by: 2956009,
  rank: 112,
  popularity: 1,
  members: 4194641,
  favorites: 181645,
  synopsis:
    "Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called Titans, forcing humans to hide in fear behind enormous concentric walls. What makes these giants truly terrifying is that their taste for human flesh is not born out of hunger but what appears to be out of pleasure. To ensure their survival, the remnants of humanity began living within defensive barriers, resulting in one hundred years without a single titan encounter. However, that fragile calm is soon shattered when a colossal Titan manages to breach the supposedly impregnable outer wall, reigniting the fight for survival against the man-eating abominations.\n\nAfter witnessing a horrific personal loss at the hands of the invading creatures, Eren Yeager dedicates his life to their eradication by enlisting into the Survey Corps, an elite military unit that combats the merciless humanoids outside the protection of the walls. Eren, his adopted sister Mikasa Ackerman, and his childhood friend Armin Arlert join the brutal war against the Titans and race to discover a way of defeating them before the last walls are breached.\n\n[Written by MAL Rewrite]",
  background:
    "Shingeki no Kyojin adapts content from the first eight volumes of Hajime Isayama's award-winning manga of the same name. The anime won the Animation of the Year in the Television category at the Tokyo Anime Award Festival in 2014.",
  season: "spring",
  year: 2013,
  broadcast: {
    day: "Sundays",
    time: "01:58",
    timezone: "Asia/Tokyo",
    string: "Sundays at 01:58 (JST)",
  },
  producers: [
    {
      mal_id: 10,
      type: "anime",
      name: "Production I.G",
      url: "https://myanimelist.net/anime/producer/10/Production_IG",
    },
    {
      mal_id: 53,
      type: "anime",
      name: "Dentsu",
      url: "https://myanimelist.net/anime/producer/53/Dentsu",
    },
    {
      mal_id: 143,
      type: "anime",
      name: "Mainichi Broadcasting System",
      url: "https://myanimelist.net/anime/producer/143/Mainichi_Broadcasting_System",
    },
    {
      mal_id: 144,
      type: "anime",
      name: "Pony Canyon",
      url: "https://myanimelist.net/anime/producer/144/Pony_Canyon",
    },
    {
      mal_id: 159,
      type: "anime",
      name: "Kodansha",
      url: "https://myanimelist.net/anime/producer/159/Kodansha",
    },
    {
      mal_id: 1557,
      type: "anime",
      name: "Pony Canyon Enterprises",
      url: "https://myanimelist.net/anime/producer/1557/Pony_Canyon_Enterprises",
    },
  ],
  licensors: [
    {
      mal_id: 102,
      type: "anime",
      name: "Funimation",
      url: "https://myanimelist.net/anime/producer/102/Funimation",
    },
  ],
  studios: [
    {
      mal_id: 858,
      type: "anime",
      name: "Wit Studio",
      url: "https://myanimelist.net/anime/producer/858/Wit_Studio",
    },
  ],
  genres: [
    {
      mal_id: 1,
      type: "anime",
      name: "Action",
      url: "https://myanimelist.net/anime/genre/1/Action",
    },
    {
      mal_id: 46,
      type: "anime",
      name: "Award Winning",
      url: "https://myanimelist.net/anime/genre/46/Award_Winning",
    },
    {
      mal_id: 8,
      type: "anime",
      name: "Drama",
      url: "https://myanimelist.net/anime/genre/8/Drama",
    },
    {
      mal_id: 41,
      type: "anime",
      name: "Suspense",
      url: "https://myanimelist.net/anime/genre/41/Suspense",
    },
  ],
  explicit_genres: [],
  themes: [
    {
      mal_id: 58,
      type: "anime",
      name: "Gore",
      url: "https://myanimelist.net/anime/genre/58/Gore",
    },
    {
      mal_id: 38,
      type: "anime",
      name: "Military",
      url: "https://myanimelist.net/anime/genre/38/Military",
    },
    {
      mal_id: 76,
      type: "anime",
      name: "Survival",
      url: "https://myanimelist.net/anime/genre/76/Survival",
    },
  ],
  demographics: [
    {
      mal_id: 27,
      type: "anime",
      name: "Shounen",
      url: "https://myanimelist.net/anime/genre/27/Shounen",
    },
  ],
};

const episode = {
  id: "number",
  title: "Asteroid Blues",
  title_japanese: "アステロイド・ブルース",
  title_romanji: "Asteroid Blues ",
  releasedAt: "1998-10-24T00:00:00+00:00",
  episodeNumber: 1,
  score: 4.36,
  filler: false,
  recap: false,
};

const episodeMapping = {
  id: "",
  episodeId: "",
  providerName: "string",
  providerId: "string",
};

const episodeTorrentSource = {
  torrentHash: "4DCDDD6DEB6FDE94DAE41F9991FE4223C30972E8",
  quality: "1080p",
  type: "bluray",
  videoCodec: "x264",
  bitDepth: "8",
  audioChannels: "2.0",
  size: "1.59 GB",
  sizeBytes: 1707249500,
};

const episodeScrapeSource = {
  epsiodeMappingId: "",
  url: "steinsgate-3?ep=213",
};
