import { Album } from "../types";
import { artists } from "./artists";

const Hichkas_JangaleAsfalt: Album = {
  title: "Jangale Asfalt",
  artists: [artists.Hichkas, artists.Mahdyar],
  year: 2006,
  coverArtUrl:
    "https://ia902902.us.archive.org/7/items/mbid-8b6a64b9-bf0b-45c8-a408-f4914f0e9cf8/__ia_thumb.jpg",
  links: [
    {
      url: "https://open.spotify.com/album/0EzpP7WqNBKAMuzI7MQoGR",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/mahdyar/sets/asphalt-jungle",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Sadegh_NashodBegam: Album = {
  title: "Nashod Begam",
  artists: [artists.Sadegh],
  year: 2023,
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02b31f3fbb63cab35e89bb5989",
  links: [
    {
      url: "https://open.spotify.com/album/22C1OnNz1EvwYCEmrpBPxd",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=PLtMUwssBNKDeI4TAH-dbqo8qHFfgb-jZW",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/sadeghvahedi/sets/nashod-begam",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Bahram_Heech: Album = {
  title: "Heech",
  artists: [artists.Bahram],
  year: 2025,
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-G0pFlPgSIzEDbw5y-sacW8Q-t500x500.jpg",
  links: [
    {
      url: "https://soundcloud.com/bahramnouraei/sets/heech",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Bahram_Sokoot: Album = {
  title: "Sokoot",
  artists: [artists.Bahram],
  year: 2011,
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-Ii20YbDXFAUuEvXK-Zqh2FQ-t500x500.jpg",
  links: [
    {
      channel: "SoundCloud",
      isOfficial: false,
      url: "https://soundcloud.com/bahramnouraeiarchive/sets/sokoot",
    },
  ],
};

const Bahram_24Saat: Album = {
  title: "24 Saat",
  artists: [artists.Bahram, artists.Atour],
  year: 2008,
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-0LZNGXEczUdKJJq5-6VzJ6Q-t500x500.jpg",
  links: [
    {
      url: "https://soundcloud.com/bahramnouraeiarchive/sets/24-saat",
      channel: "SoundCloud",
      isOfficial: false,
    },
  ],
};

const Bahram_Sorena_KhooneKhorshid: Album = {
  title: "Khoone Khorshid",
  artists: [artists.Bahram, artists.Sorena],
  year: 2024,
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-a5sK4KyTsuPqlrZV-VsASVQ-t500x500.jpg",
  links: [
    {
      url: "https://soundcloud.com/bahramnouraei/sets/khoonekhorshidep",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Bahram_Khodha: Album = {
  title: "Khodha",
  artists: [artists.Bahram],
  year: 2023,
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-LhbcrJ1yhaLs6Xt5-ZnkxBQ-t500x500.jpg",
  links: [
    {
      url: "https://soundcloud.com/bahramnouraei/sets/khodha",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Bahram_Gozaar: Album = {
  title: "Gozaar",
  artists: [artists.Bahram],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-6ROTTModesHK8MNG-iTdytQ-t500x500.jpg",
  year: 2020,
  links: [
    {
      url: "https://soundcloud.com/bahramnouraei/sets/eiz8ykd6t6rk",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Bahram_EshtebaheKhoob: Album = {
  title: "Eshtebahe Khoob",
  artists: [artists.Bahram],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-nmfqCUJsH6V82gOd-rZRn6w-t500x500.jpg",
  year: 2015,
  links: [
    {
      url: "https://soundcloud.com/bahramnouraei/sets/eshtebahe-khoob",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const Veda_Pareesh: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/pareesh",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000604184362-ygh2po-t500x500.jpg",
  artists: [artists.Veda, artists.Atour, artists.Mezrab, artists.Farsea],
  title: "Pareesh",
  year: 2019,
};

const Rez_Shahrvand: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/shahrvand",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/6uc847VQpYq1y5NYwghr8W?si=-kInvjirT1i4sAQfnB9eww",
      channel: "Spotify",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000248057903-8xix3s-t500x500.jpg",
  artists: [artists.Rez, artists.Mezrab, artists.Atour, artists.Farsea],
  title: "Shahrvand",
  year: 2017,
};

const Sorena_Negar: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/negar",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000151188226-o8lkxv-t500x500.jpg",
  artists: [artists.Sorena, artists.Atour, artists.Mezrab],
  title: "Negar",
  year: 2016,
};

const Navid_Yek: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/yek",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000135914651-vc994p-t500x500.jpg",
  artists: [artists.Navid, artists.Mezrab, artists.Atour, artists.Yara],
  title: "Yek",
  year: 2015,
};

const Sorena_Aavaar: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/aavaar",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/atour/sets/aavaar",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000070224407-mp657s-t500x500.jpg",
  artists: [artists.Sorena, artists.Atour, artists.Mezrab],
  title: "Aavaar",
  year: 2014,
};

const Rez_Rangi: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/rangi",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/atour/sets/rangi",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/0ZwoO3vP72ba70cFC61hRn?si=VMyei-PzQsC6mHTiVQ4Oyw",
      channel: "Spotify",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000060934962-gxp8dr-t500x500.jpg",
  artists: [artists.Rez, artists.Mezrab, artists.Atour],
  title: "Rangi",
  year: 2013,
};

const Rez_Mozmen: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/mozmen",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/atour/sets/rez-mozmen",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/7BINjj7erQbTIqa4c8Nno4?si=caTwBdlZT-qdOy1g055xHw",
      channel: "Spotify",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000033795935-ewnvmp-t500x500.jpg",
  artists: [artists.Rez, artists.Atour, artists.Mezrab],
  title: "Mozmen",
  year: 2012,
};

const Navid_Khesht: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/khesht",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/atour/sets/navid-khesht",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-Az3Xy5jkzIimAce6-3L3ztQ-t500x500.jpg",
  artists: [artists.Navid, artists.Atour, artists.Mezrab],
  title: "Khesht",
  year: 2011,
};

const Sorena_Mojassameh: Album = {
  links: [
    {
      url: "https://soundcloud.com/alisorena/sets/mojassameh",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-Go9Wznkrh4kVSEBz-mDjNPA-t500x500.jpg",
  artists: [
    artists.Sorena,
    artists.Atour,
    artists.Farshad,
    artists.Dehghan,
    artists.PooYar,
    artists.Najwa,
  ],
  title: "Mojassameh",
  year: 2025,
};

const Sorena_Gavazn: Album = {
  links: [
    {
      url: "https://soundcloud.com/alisorena/sets/gavazn",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-1xnmYbyWxQcggkg9-egnYYQ-t500x500.jpg",
  artists: [artists.Sorena, artists.Dehghan, artists.Shemrooni, artists.Najwa],
  title: "Gavazn",
  year: 2021,
};

const Sorena_Kavir: Album = {
  links: [
    {
      url: "https://soundcloud.com/alisorena/sets/kavir",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000261531032-54ikpu-t500x500.jpg",
  artists: [artists.Sorena, artists.Dehghan],
  title: "Kavir",
  year: 2017,
};

const Sorena_MardeTanha: Album = {
  links: [
    {
      url: "https://soundcloud.com/alisorena/sets/ali-sorena-marde-tanha",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000018040550-8m5sqv-t500x500.jpg",
  artists: [artists.Sorena, artists.ShahabAsgari],
  title: "Marde Tanha",
  year: 2012,
};

const Navid_BeVaghteNoon: Album = {
  links: [
    {
      url: "https://soundcloud.com/divarrecords/sets/be-vaghte-noon",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-qsyU7fqaJFGnwDz0-qz1izQ-t500x500.jpg",
  artists: [
    artists.Navid,
    artists.Atour,
    artists.Farsea,
    artists.Naraka,
    artists.Dehghan,
    artists.Najwa,
    artists.Shemrooni,
    artists.Dahesh,
  ],
  title: "Be Vaghte Noon",
  year: 2023,
};

const Sadegh_Perspective: Album = {
  links: [
    {
      url: "https://soundcloud.com/sadeghvahedi/sets/perspective",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-q95JrzggAA4nCbJw-q8B8og-t500x500.jpg",
  artists: [artists.Sadegh],
  title: "Perspective",
  year: 2021,
};

const Sadegh_parvaresh: Album = {
  links: [
    {
      url: "https://soundcloud.com/sadeghvahedi/sets/parvaresh",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-qt2Rv41y5CdG8hTS-a2nyvw-t500x500.jpg",
  artists: [artists.Sadegh, artists.TDey],
  title: "parvaresh",
  year: "????",
};

const Sadegh_SarbazeKhoda: Album = {
  links: [
    {
      url: "https://soundcloud.com/sadeghvahedi/sets/sarbaze-khoda",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-WLcmwtxAaNHlyUit-YezQeQ-t500x500.jpg",
  artists: [artists.Sadegh],
  title: "Sarbaze Khoda",
  year: "????",
};

const Sadegh_SobhBekheirIran: Album = {
  links: [
    {
      url: "https://soundcloud.com/sadeghvahedi/sets/sobh-bekheir-iran",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-xeFguZm2Tp5ZrUUK-SCBvyA-t500x500.jpg",
  artists: [artists.Sadegh, artists.Ho3ein, artists.Poornam],
  title: "Sobh Bekheir Iran",
  year: "????",
};

const Sadegh_KasiBeNameKhoda: Album = {
  links: [
    {
      url: "https://soundcloud.com/sadeghvahedi/sets/kasi-be-name-khoda",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-QbVM0PNoWVFHEUaN-bTfymA-t500x500.jpg",
  artists: [artists.Sadegh, artists.Ho3ein, artists.Sogand, artists.Andish],
  title: "Kasi Be Name Khoda",
  year: "????",
};

const Sayf_Davoom: Album = {
  links: [
    {
      url: "https://soundcloud.com/sayf-tunes/sets/davoom",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-KX4a25oRt5LNnPU4-tjT8tQ-t500x500.jpg",
  artists: [artists.Sayf, artists.Kenzler],
  title: "Davoom",
  year: 2025,
};

const Sayf_Afraan: Album = {
  links: [
    {
      url: "https://soundcloud.com/sayf-tunes/sets/afraan",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-JfO6DW36EoLrDxfm-cRCSBg-t500x500.jpg",
  artists: [artists.Sayf, artists.Sam, artists.Kenzler, artists.MoeinFallah],
  title: "Afraan",
  year: 2023,
};

const Sayf_Rahaa: Album = {
  links: [
    {
      url: "https://soundcloud.com/sayf-tunes/sets/rahaa-lp-album",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-gJHeTOJGlWH9DQsv-8pHHfg-t500x500.jpg",
  artists: [
    artists.Sayf,
    artists.Parish,
    artists.Faghan,
    artists.SepehrBeigi,
    artists.Ebrahim,
    artists.MimKaaf,
    artists.AshiBeatz,
  ],
  title: "Rahaa",
  year: 2023,
};

const Sayf_Parishan: Album = {
  links: [
    {
      url: "https://soundcloud.com/sayf-tunes/sets/parishan-album-prod-ebrahim",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-ixWtjMqf7iOxnzJC-XmRzWQ-t500x500.jpg",
  artists: [artists.Sayf, artists.Ebrahim],
  title: "Parishan",
  year: 2022,
};

const Fadaei_Eshgh: Album = {
  links: [
    {
      url: "https://soundcloud.com/mahdyar/sets/eshgh",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-MZBdFtQCsT4L53Tv-83AqwQ-t500x500.jpg",
  artists: [artists.Fadaei, artists.Mahdyar],
  title: "Eshgh",
  year: 2024,
};

const Fadaei_Hagh: Album = {
  links: [
    {
      url: "https://soundcloud.com/mahdyar/sets/hagh",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-CmgdPdkvmevQPRgf-jXqxZw-t500x500.jpg",
  artists: [artists.Fadaei, artists.Mahdyar],
  title: "Hagh",
  year: 2022,
};

const Fadaei_Adl: Album = {
  links: [
    {
      url: "https://soundcloud.com/mahdyar/sets/adl",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000034052077-cgoipf-t500x500.jpg",
  artists: [artists.Fadaei, artists.Mahdyar, artists.Hichkas, artists.Quf],
  title: "Adl",
  year: 2012,
};

const Quf_ZiroBameZirzamin: Album = {
  links: [
    {
      url: "https://soundcloud.com/mahdyar/sets/zir-o-bam-e-zirzamin",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000012133938-rvnzjo-t500x500.jpg",
  artists: [
    artists.Quf,
    artists.Mahdyar,
    artists.Bidad,
    artists["7Khat"],
    artists.Lowkey,
    artists.Fadaei,
  ],
  title: "Zir o Bam e Zirzamin",
  year: 2011,
};

const Mahdyar_TheTourOfDuty: Album = {
  links: [
    {
      url: "https://soundcloud.com/mahdyar/sets/the-tour-of-duty-ep",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-000005937834-v88foo-t500x500.jpg",
  artists: [
    artists.Mahdyar,
    artists.Hichkas,
    artists.Reveal,
    artists.Fadaei,
    artists.Quf,
  ],
  title: "The Tour of Duty",
  year: 2011,
};

const Hidden_Pizza: Album = {
  links: [
    {
      url: "https://soundcloud.com/aslistream/sets/pizza",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-yTRIrN0JDZq2i7OP-4XSecQ-t500x500.jpg",
  artists: [artists.Hidden, artists.Shayea],
  title: "Pizza",
  year: 2024,
};

const Shayea_Amadebash: Album = {
  links: [
    {
      url: "https://soundcloud.com/aslistream/sets/amadebash",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-RCqN1gg7tuOAsKmG-7PcQ0Q-t500x500.jpg",
  artists: [
    artists.Shayea,
    artists.Mahyar,
    artists.TaraSalahi,
    artists.Hidden,
    artists.Khalvat,
    artists.SinaSae,
    artists.Deon,
    artists.Catchybeatz,
    artists.Zaal,
    artists.Hoomaan,
    artists.Maslak,
    artists.Deon,
    artists.Poori,
    artists.Rez,
    artists.Canis,
  ],
  title: "Amadebash",
  year: 2023,
};

const Daniyal_Keder: Album = {
  links: [
    {
      url: "https://soundcloud.com/aslistream/sets/daniyal-keder",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-gU80TvDzNVucn5Tc-z8QMkA-t500x500.jpg",
  artists: [
    artists.Daniyal,
    artists.Taniya,
    artists.Pishro,
    artists.Mahyar,
    artists.Shayea,
  ],
  title: "Keder",
  year: 2020,
};

const Shayea_DoBeShak: Album = {
  links: [
    {
      url: "https://soundcloud.com/aslistream/sets/shayea-do-be-shak",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-gX33CwH1S90tfVzF-9dpd1Q-t500x500.jpg",
  artists: [artists.Shayea, artists.Ho3ein, artists.TDey],
  title: "Do Be Shak",
  year: 2015,
};

const Shayea_Kerm: Album = {
  links: [
    {
      url: "https://soundcloud.com/aslistream/sets/shayea-kerm",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-yM9GS5xXvBF5yzFh-FocQqw-t500x500.jpg",
  artists: [artists.Shayea, artists.Ho3ein],
  title: "Kerm",
  year: 2013,
};

const Sadegh_ShabaRadepaTanhaei: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/6cNFNqT2kkeaQH4RP5RC5h",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02d31a54749646bb2654b7e623",
  artists: [artists.Sadegh, artists.Ho3ein, artists.TDey],
  title: "Shaba, Radepa, Tanhaei",
  year: "????",
};

const Hichkas_Mojaz: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/0dNp4zikWlOlLZokCChrCp",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e0225c3b77a836e11c65822078f",
  artists: [
    artists.Hichkas,
    artists.Mahdyar,
    artists.Fadaei,
    artists.Quf,
    artists.Reveal,
  ],
  title: "Mojaz",
  year: 2020,
};

const Shayea_Asabani: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/0MtvwoG4ZAOmzphXEtlPQ2",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-N9UUuzcJ9yJLdPbT-vdLf9Q-t500x500.jpg",
  artists: [
    artists.Shayea,
    artists.Alibi,
    artists.Daniyal,
    artists.Mahyar,
    artists.Daniyal,
  ],
  title: "Asabani",
  year: 2021,
};

const Shayea_Injaneb: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/2UDaGDyCb6IJfXWZS0CiRQ",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e020d96bf6ba068e1a17e438b44",
  artists: [
    artists.Shayea,
    artists.Mahyar,
    artists.MiladS,
    artists.Alibi,
    artists.Minoram,
  ],
  title: "Injaneb",
  year: 2019,
};

const Pishro_Nirvana: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/3qjVDg0hjqQnTg3lGzEvgK",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e0282f420b7598a58f86c545e38",
  artists: [artists.Pishro, artists.Canis, artists.Putak],
  title: "Nirvana",
  year: 2023,
};

const Pishro_Azad: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/0FiP6WjptERrgN6j4RJPPU",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02dcb57d9e0e20a59d314f6273",
  artists: [artists.Pishro, artists.Owj],
  title: "Azad",
  year: 2019,
};

const Pishro_RailVol1: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/0Bcemh18XSNOBUGq3VoTdP",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02b0ad1898d3b6262a1e8b71aa",
  artists: [artists.Pishro, artists.Ho3ein, artists.Owj, artists.SinaShahkar],
  title: "Rail (Vol. 1)",
  year: 2017,
};

const Pishro_AghazInjast: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/13wZC5pAixcNW3MhnvZPne",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e026562e4a7d568673e9a483dc6",
  artists: [
    artists.Pishro,
    artists.Kave,
    artists["7Ganeh"],
    artists.Owj,
    artists.BigBoy,
    artists.RouzbehQaem,
    artists.Ghadar,
    artists.Satrap,
  ],
  title: "Aghaz Injast",
  year: 2013,
};

const Pishro_DoraneTalaei: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/0rjUxVxlaCH2YuKFVtZgtY",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02f5f28827b3b1d3a981760d10",
  artists: [
    artists.Pishro,
    artists.Owj,
    artists.Tohi,
    artists.Tataloo,
    artists.Erfan,
    artists.Sogand,
    artists.Tataloo,
    artists.SahandQuazi,
    artists.ManouchehrValizadeh,
    artists.HamidPanahi,
  ],
  title: "Dorane Talaei",
  year: 2012,
};

const Pishro_Parvaz: Album = {
  links: [
    {
      url: "https://open.spotify.com/album/0iUOpR76ol1mLG7yfWLkLv",
      isOfficial: true,
      channel: "Spotify",
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02e64819109f00d1f3fc20eec2",
  artists: [
    artists.Pishro,
    artists.Sogand,
    artists.SinaSae,
    artists.Sadegh,
    artists.Kamyar,
    artists.Owj,
    artists.ShayanAsphalt,
    artists.Satrap,
    artists.Ghadar,
    artists.Sinab,
    artists.Catchybeatz,
    artists.HamidPanahi,
    artists.Nariman,
  ],
  title: "Parvaz",
  year: 2021,
};

const Pishro_Acemoon: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=PLNrt7NiRUFrMnrGS-nBO0qUgTEQfuxsAk",
      isOfficial: true,
      channel: "YouTube",
    },
  ],
  coverArtUrl: "https://i.ytimg.com/vi/lkwI-C3Mw0s/hqdefault.jpg",
  artists: [artists.Pishro, artists.Tohi, artists.Owj],
  title: "Acemoon",
  year: "????",
};

const Pishro_Barandazi: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=PLNrt7NiRUFrOCSHJ6rPmMlcgpvoXDSz6k",
      isOfficial: true,
      channel: "YouTube",
    },
  ],
  coverArtUrl: "https://i.ytimg.com/vi/Ufu1dW66F9g/hqdefault.jpg",
  artists: [artists.Pishro],
  title: "Barandazi",
  year: "????",
};

const Pishro_JahanameSaket: Album = {
  links: [
    {
      url: "https://soundcloud.com/user-859117786/sets/reza-pishro-jahaname-saket",
      isOfficial: false,
      channel: "SoundCloud",
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-tzwNz3fGzrOZ0YZ6-Nu9nJg-t500x500.jpg",
  artists: [
    artists.Pishro,
    artists.Hichkas,
    artists.Tataloo,
    artists.Mahdyar,
    artists.HamidPanahi,
  ],
  title: "Jahaname Saket",
  year: 2007,
};

const Owj_Sefid: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=PLXSNYwjH57OKrBrFGouOGCjBJ9v_cstb7",
      isOfficial: true,
      channel: "YouTube",
    },
    {
      url: "https://soundcloud.com/owjali/sets/album-sefid",
      isOfficial: true,
      channel: "SoundCloud",
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-zpU86WCbHcHVygQ7-EU8Q8w-t500x500.jpg",
  artists: [artists.Owj],
  title: "Sefid",
  year: 2024,
};

const Owj_ShakiNist: Album = {
  links: [
    {
      url: "https://soundcloud.com/owjali/sets/ali-owj-album-shaki-nist",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=PLXSNYwjH57OLLGiVVgMOGYL8NvY6BUy64",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-mQIYJdtMqOrSeaAv-BoGGzA-t500x500.jpg",
  artists: [artists.Owj, artists.TDey],
  title: "Shaki Nist",
  year: "????",
};

const Owj_AzKhodemanShorouKonim: Album = {
  links: [
    {
      url: "https://soundcloud.com/owjali/sets/album-az-khodeman-shorou-konim",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=PLXSNYwjH57OLVBO_u528VAvUnU6oAC7rK",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-bz4GVf60Vj1AiAtU-y5RaYQ-t500x500.jpg",
  artists: [artists.Owj, artists.Pishro, artists.TDey, artists.Alibi],
  title: "Az Khodeman Shorou Konim",
  year: "????",
};

const Owj_Bargashtam: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=PLXSNYwjH57OK0bioNPh3N9KME45ww9OoR",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/owjali/sets/album-bargashtam",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  coverArtUrl: "https://i.ytimg.com/vi/Dy5E_8h0N5A/hqdefault.jpg",
  artists: [artists.Owj],
  title: "Bargashtam",
  year: "????",
};

const Owj_Jadou: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=PLXSNYwjH57OLRpg_kTgp4hbEWPqNwIgr_",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/owjali/sets/album-jadou",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
  artists: [
    artists.Owj,
    artists.Pishro,
    artists.TDey,
    artists.Satrap,
    artists.RouzbehQaem,
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-TFgp1e6DGWs30R5N-HjYBHg-t500x500.jpg",
  title: "Jadou",
  year: "????",
};

const Owj_MadreseGhadimi: Album = {
  links: [
    {
      url: "https://soundcloud.com/owjali/sets/album-madrese-ghadimi",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=PLXSNYwjH57OILDKHHlSj3ji2_3h0NMQ38",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i1.sndcdn.com/artworks-eiHvJ00xCXlPWOOv-t8s0eQ-t500x500.jpg",
  artists: [artists.Owj],
  title: "Madrese Ghadimi",
  year: "????",
};

const Zakhmi_Mehraboon: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_n3fibklXgsnFYC7bVDl0YHpxoBfIM4oJ0",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/75zv6v0DISo36fh9MLE9QL",
      channel: "Spotify",
      isOfficial: true,
    },
  ],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02969238bf97708a56b39f2f8a",
  artists: [
    artists.Zakhmi,
    artists.Sogand,
    artists.Canis,
    artists.Leito,
    artists.Shug,
  ],
  title: "Mehraboon",
  year: 2021,
};

const Zakhmi_Shakhsi: Album = {
  links: [
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_n-EK_8ZPhnw505DsESegvcvYC-ThsQRSQ",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/3qUULxcBJJa6Nhq6Xlt5ol",
      channel: "Spotify",
      isOfficial: true,
    },
  ],
  artists: [artists.Zakhmi, artists.Hidden, artists.Canis, artists.GDaal],
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02674dd29a8e4897e104b1ce2b",
  title: "Shakhsi",
  year: 2018,
};

const Erfan_AzKhanehTaGoor: Album = {
  title: "Az Khaneh Ta Goor",
  artists: [artists.Erfan],
  year: 2007,
  coverArtUrl:
    "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ca/03/08/ca030825-9ba9-8633-6c5f-d98070154720/b6bdcda6-281d-4a80-b8d8-23e389067b0b.jpg/600x600bb.jpg",
  links: [
    {
      url: "https://music.apple.com/us/album/az-khaneh-ta-goor/1736172085",
      channel: "Apple Music",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/erfanpaydar/sets/az-khaneh-ta-goor",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/3an8he04HEB449AELrnYXq?si=lNJ1WyShSfCTYYpzIjQ_IA",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=PLkZJcnzD94rh-NaClaDT9sS9C7kpF2NzJ",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
};

const Erfan_Hamishegi: Album = {
  title: "Hamishegi",
  artists: [artists.Erfan],
  year: 2010,
  coverArtUrl:
    "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6b/a3/0c/6ba30c1b-aae6-45d2-0e71-f32d99d1b3f9/f7a11bc3-ff05-45c8-b6d8-ae8aa256f393.jpg/600x600bb.jpg",
  links: [
    {
      url: "https://music.apple.com/us/album/hamishegi/1742421496",
      channel: "Apple Music",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/erfanpaydar/sets/hamishegi",
      channel: "SoundCloud",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/2qsjXt8K7dJmWXKStWobZZ?si=8okAIcYmQ8uElFG3LDRAgw",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=PLkZJcnzD94rgqdy1PufRSNgb5d_U8QBqK",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
};

const Erfan_Khodafezi: Album = {
  title: "Khodafezi",
  artists: [artists.Erfan],
  year: 2016,
  coverArtUrl:
    "https://is1-ssl.mzstatic.com/image/thumb/Music69/v4/d2/54/4d/d2544d4a-b359-6624-5ce9-a2299ac35eda/190394295073.jpg/600x600bb.jpg",
  links: [
    {
      url: "https://music.apple.com/us/album/khodafezi/1087203688",
      channel: "Apple Music",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/7kkFr6XNZVWbi3UjWljKeS",
      channel: "Spotify",
      isOfficial: true,
    },
  ],
};

const Erfan_AyatolTrap: Album = {
  title: "Ayatoltrap",
  artists: [artists.Erfan, artists.GDaal],
  year: 2018,
  coverArtUrl:
    "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e8/d8/b2/e8d8b295-48d3-760f-d7ef-c594169b115f/a659388a-e786-4e03-8937-59129c40e1ac.jpg/600x600bb.jpg",
  links: [
    {
      url: "https://music.apple.com/us/album/ayatoltrap/1573555147",
      channel: "Apple Music",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/alireza-hosseini-41767363/sets/untitled-playlist-1",
      channel: "SoundCloud",
      isOfficial: false,
    },
    {
      url: "https://open.spotify.com/album/72e7Y18H7PG6nVQsDam22A?si=7XPRpqgOTMqEUB9eQeh4HQ",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_mpD7kjM6dQrHhoiPFviUgB3q2q5f7a330",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
};

const Erfan_Angizeh: Album = {
  title: "Angizeh",
  artists: [artists.Erfan, artists.DaraPaydar],
  year: 2020,
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d0000b27336f576f7d852eec0c15b89a0",
  links: [
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_kUEmB6CYv0e_mDeTCDZqsBZhDJDNgHyc4",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/1QMZiqfGiriGMqVgN0oVVC?si=7nPjlfPNRUaIWxs4idlEcA",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/alireza-hosseini-41767363/sets/angizeh-erfan-dara-k",
      channel: "SoundCloud",
      isOfficial: false,
    },
  ],
};

const Zedbazi_ZakharNameh: Album = {
  title: "Zakhar Nameh",
  artists: [artists.Zedbazi],
  year: 2012,
  coverArtUrl:
    "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/22/40/3a/22403ace-d7c6-b277-3e7a-76f7ad95879f/artwork.jpg/600x600bb.jpg",
  links: [
    {
      url: "https://music.apple.com/us/album/zakhar-nameh/1461513616",
      channel: "Apple Music",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/user-472187625/sets/zakhar-nameh",
      channel: "SoundCloud",
      isOfficial: false,
    },
    {
      url: "https://open.spotify.com/album/54khkQqXTgRRurB3lXh1vG?si=jRhozVVUQjG9q6K0kTCEUw",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_lJjyWdSsES9vZelrrAmLRaL0Hvy9OXLHU",
      channel: "YouTube",
      isOfficial: true,
    },
  ],
};

const SalomeMC_Delirium: Album = {
  title: "Delirium",
  artists: [artists.SalomeMC, artists.Shirali],
  year: 2006,
  coverArtUrl:
    "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/25/6a/96/256a9610-a8db-ae8c-d9ca-5f3fba00587b/053000897989_cover.jpg/600x600bb.jpg",
  links: [
    {
      url: "https://music.apple.com/us/album/delirium/1517050969",
      channel: "Apple Music",
      isOfficial: true,
    },
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_k3zrFvlZCt90LkV0UA3JpJzBFaLp_pjLo",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/1noQl9Z6ewcBrtLSegaVQz?si=wN66gGkKRm2Pbh4rLAP4OQ",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/salomemcee/sets/delirium",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const SalomeMC_HastamRasman: Album = {
  title: "Hastam Rasman",
  artists: [artists.SalomeMC],
  year: 2013,
  coverArtUrl:
    "https://i.scdn.co/image/ab67616d00001e02fc61d44f0c5324e237ae4c7b",
  links: [
    {
      url: "https://www.youtube.com/playlist?list=OLAK5uy_kHHjqAsfVXG9jkO889Rur3tQXUekljfWE",
      channel: "YouTube",
      isOfficial: true,
    },
    {
      url: "https://open.spotify.com/album/6Pd2ftRd147mp64XT7NhL3?si=gQXoyPyaTzmDX6lEixXFJg",
      channel: "Spotify",
      isOfficial: true,
    },
    {
      url: "https://soundcloud.com/salomemcee/sets/i-officially-exist",
      channel: "SoundCloud",
      isOfficial: true,
    },
  ],
};

const goodAlbums: Album[] = [
  SalomeMC_HastamRasman,
  SalomeMC_Delirium,
  Zedbazi_ZakharNameh,
  Erfan_Angizeh,
  Erfan_AyatolTrap,
  Erfan_Khodafezi,
  Erfan_Hamishegi,
  Erfan_AzKhanehTaGoor,
  Owj_ShakiNist,
  Zakhmi_Mehraboon,
  Zakhmi_Shakhsi,
  Owj_Jadou,
  Owj_MadreseGhadimi,
  Owj_AzKhodemanShorouKonim,
  Owj_Bargashtam,
  Owj_Sefid,
  Sadegh_ShabaRadepaTanhaei,
  Bahram_EshtebaheKhoob,
  Bahram_Gozaar,
  Bahram_Khodha,
  Bahram_Sorena_KhooneKhorshid,
  Bahram_24Saat,
  Bahram_Heech,
  Bahram_Sokoot,
  Hichkas_JangaleAsfalt,
  Sadegh_NashodBegam,
  Veda_Pareesh,
  Rez_Shahrvand,
  Sorena_Negar,
  Navid_Yek,
  Sorena_Aavaar,
  Rez_Rangi,
  Rez_Mozmen,
  Navid_Khesht,
  Sorena_Mojassameh,
  Sorena_Gavazn,
  Sorena_Kavir,
  Sorena_MardeTanha,
  Navid_BeVaghteNoon,
  Sadegh_Perspective,
  Sadegh_parvaresh,
  Sadegh_SarbazeKhoda,
  Sadegh_SobhBekheirIran,
  Sadegh_KasiBeNameKhoda,
  Sayf_Davoom,
  Sayf_Afraan,
  Sayf_Rahaa,
  Sayf_Parishan,
  Fadaei_Eshgh,
  Fadaei_Hagh,
  Fadaei_Adl,
  Quf_ZiroBameZirzamin,
  Mahdyar_TheTourOfDuty,
  Hidden_Pizza,
  Shayea_Amadebash,
  Daniyal_Keder,
  Shayea_DoBeShak,
  Shayea_Kerm,
  Hichkas_Mojaz,
  Shayea_Asabani,
  Shayea_Injaneb,
  Pishro_Nirvana,
  Pishro_Azad,
  Pishro_RailVol1,
  Pishro_AghazInjast,
  Pishro_DoraneTalaei,
  Pishro_Parvaz,
  Pishro_Acemoon,
  Pishro_Barandazi,
  Pishro_JahanameSaket,
];

goodAlbums.sort(() => Math.random() - 0.5);

export { goodAlbums };

// TODO:
// artists.atour rez navid bamdad kaboos daygard hidden hamzad yaserbinam eblis/hosein epicure shayea, sciah/tahamtan, aghardeshir
// leito?????
// every artist I follow on soundcloud
// arash lavar nishkhand
// every artist every artist I like follows and likes
// good rappi pages on insta for inspirarion
// sorena farshad tes
// nagsh
// yahya faham sezavar
// yas soel moer
// artists.Yaram Mokhtari
// prod  artists.Najwa
// prod artists.shemrooni
// prod artists.dehghan
// Choub Khat (ba nima nimosh kar karde ghablan), aha ashkan

// check every artis I have, but their reposts
// t-dey
// fadaei dariush quf
// mohamad bibak
// mahyar, shervin hajipour?
// oon ke ba enorto r&b mikhoond, hesam molaei
// khalvat sinasaei maslak rez canis  daniyal
// tighe
// this album does not exist on ali owj's soundcloud/spotify, check if it is real album https://soundcloud.com/user-859117786/sets/ali-owj-motarez-album
// emziper
// bigboy aminbiga AlirezaHakem ghadar satrap
// jarsha
// farid (faride 7) putak
// checkout this link for albms that pishro is in: https://fa.wikipedia.org/wiki/%D8%AA%D8%B1%D8%A7%D9%86%D9%87%E2%80%8C%D8%B4%D9%86%D8%A7%D8%B3%DB%8C_%D8%B1%D8%B6%D8%A7_%D9%BE%DB%8C%D8%B4%D8%B1%D9%88
// erfan khashayar sarkesh
// ask people you like their taste, including some of the people whose work I shared here
// i had almost no girl rappers, research and add
// https://fa.wikipedia.org/wiki/%D8%B1%D8%AF%D9%87:%D8%AE%D9%88%D8%A7%D9%86%D9%86%D8%AF%DA%AF%D8%A7%D9%86_%D8%B1%D9%BE_%D8%A7%D9%87%D9%84_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86
// https://fa.wikipedia.org/wiki/%D8%B1%D8%AF%D9%87:%D8%AE%D9%88%D8%A7%D9%86%D9%86%D8%AF%DA%AF%D8%A7%D9%86_%D8%B1%D9%BE_%D9%81%D8%A7%D8%B1%D8%B3%DB%8C
// https://fa.wikipedia.org/wiki/%D8%B1%D8%AF%D9%87:%D8%B1%D9%BE%D8%B1%D9%87%D8%A7%DB%8C_%D8%B2%D9%86_%D8%A7%D9%87%D9%84_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86
// hidden
// gdaal
