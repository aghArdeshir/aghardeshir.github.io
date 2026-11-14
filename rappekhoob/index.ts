import { goodAlbums } from "./db/albums";
import { Album, Single } from "./types";

const root = document.createElement("main");
root.className = "site-shell";
document.body.appendChild(root);

const albumsSection = document.createElement("section");
albumsSection.className = "catalog-section";
root.appendChild(albumsSection);

const albumsTitle = document.createElement("h1");
albumsTitle.textContent = "Albums";
albumsSection.appendChild(albumsTitle);

const albumsContainer = document.createElement("div");
albumsContainer.className = "albums-container";
albumsSection.appendChild(albumsContainer);

const singlesSection = document.createElement("section");
singlesSection.className = "catalog-section";
root.appendChild(singlesSection);

const singlesTitle = document.createElement("h2");
singlesTitle.textContent = "Singles";
singlesSection.appendChild(singlesTitle);

const singlesComingSoon = document.createElement("p");
singlesComingSoon.className = "singles-coming-soon";
singlesComingSoon.textContent = "Singles coming soon!";
singlesSection.appendChild(singlesComingSoon);

const singlesContainer = document.createElement("div");
singlesContainer.className = "singles-container";
singlesSection.appendChild(singlesContainer);

const sourceIconShapes = {
  Spotify: [
    { tag: "circle", attributes: { cx: "12", cy: "12", r: "11", fill: "#1ed760" } },
    {
      tag: "path",
      attributes: {
        d: "M5.2 9c4.5-1.3 9.7-.8 13.3 1.4M6.1 12.2c3.9-1.1 8-.6 11.1 1.2m-10.1 2c3.1-.8 6.2-.4 8.7.9",
        fill: "none",
        stroke: "#121212",
        "stroke-linecap": "round",
        "stroke-width": "1.5",
      },
    },
  ],
  YouTube: [
    { tag: "rect", attributes: { x: "2", y: "5", width: "20", height: "14", rx: "4", fill: "#ff0033" } },
    { tag: "path", attributes: { d: "m10 8.5 6 3.5-6 3.5z", fill: "#fff" } },
  ],
  SoundCloud: [
    {
      tag: "path",
      attributes: {
        d: "M8 14.2a4.2 4.2 0 0 1 5.4-4 5 5 0 0 1 9.5 2.1 2.6 2.6 0 0 1-.9 5H8z",
        fill: "#ff5500",
      },
    },
    { tag: "rect", attributes: { x: "2", y: "13", width: "1.5", height: "4.3", rx: ".7", fill: "#ff5500" } },
    { tag: "rect", attributes: { x: "4.2", y: "10", width: "1.5", height: "7.3", rx: ".7", fill: "#ff5500" } },
    { tag: "rect", attributes: { x: "6.4", y: "7", width: "1.5", height: "10.3", rx: ".7", fill: "#ff5500" } },
  ],
  "Apple Music": [
    { tag: "rect", attributes: { x: "2", y: "2", width: "20", height: "20", rx: "5", fill: "#fa243c" } },
    {
      tag: "path",
      attributes: {
        d: "M15.5 5.2v9.7a2.1 2.1 0 1 1-1.5-2V8.2l-5 1v7a2.1 2.1 0 1 1-1.5-2V8z",
        fill: "#fff",
      },
    },
  ],
} as const;

function createSourceIcon(channel: keyof typeof sourceIconShapes) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("class", "source-icon");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");

  sourceIconShapes[channel].forEach((shape) => {
    const element = document.createElementNS(namespace, shape.tag);
    Object.entries(shape.attributes).forEach(([name, value]) => {
      element.setAttribute(name, value);
    });
    icon.appendChild(element);
  });

  return icon;
}

function createCard(release: Album | Single) {
  const card = document.createElement("article");
  card.className = "release-card";
  card.style.backgroundImage = `linear-gradient(115deg, rgba(8, 8, 9, 0.9), rgba(8, 8, 9, 0.64)), url("${release.coverArtUrl}")`;

  const title = document.createElement("h2");
  title.textContent = release.title;
  card.appendChild(title);

  const artists = document.createElement("p");
  artists.className = "release-artists";
  artists.textContent =
    "Artists: " + release.artists.map((artist) => artist.name).join(", ");
  card.appendChild(artists);

  const year = document.createElement("p");
  year.className = "release-year";
  year.textContent = "Year: " + release.year;
  card.appendChild(year);

  const links = document.createElement("ul");
  links.className = "release-links";

  const linksLabel = document.createElement("p");
  linksLabel.className = "release-links-label";
  linksLabel.textContent = "Listen";
  card.appendChild(linksLabel);

  release.links.forEach((link) => {
    const listItemDom = document.createElement("li");
    links.appendChild(listItemDom);

    const anchorLinkDom = document.createElement("a");
    anchorLinkDom.setAttribute("target", "_blank");
    anchorLinkDom.setAttribute("rel", "noopener noreferrer");
    anchorLinkDom.href = link.url;
    anchorLinkDom.classList.add("release-link");
    anchorLinkDom.append(
      createSourceIcon(link.channel),
      document.createTextNode(link.channel),
    );
    if (link.isOfficial) {
      const officialMark = document.createElement("span");
      officialMark.className = "official-mark";
      officialMark.setAttribute("role", "img");
      officialMark.setAttribute("aria-label", "Official source");
      officialMark.textContent = "\u2713\uFE0E";
      anchorLinkDom.appendChild(officialMark);
      anchorLinkDom.setAttribute("title", "Official source");
    } else {
      const unofficialMark = document.createElement("span");
      unofficialMark.className = "unofficial-mark";
      unofficialMark.setAttribute("role", "img");
      unofficialMark.setAttribute(
        "aria-label",
        "This is not an official source from this artist",
      );
      unofficialMark.textContent = "\u24D8\uFE0E";
      anchorLinkDom.appendChild(unofficialMark);
      anchorLinkDom.setAttribute(
        "title",
        "This is not an official source from this artist",
      );
    }
    listItemDom.appendChild(anchorLinkDom);
  });

  card.appendChild(links);

  return card;
}

goodAlbums.forEach((album) => {
  const albumCard = createCard(album);
  albumsContainer.appendChild(albumCard);
});
