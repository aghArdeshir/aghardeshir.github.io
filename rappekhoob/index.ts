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
    anchorLinkDom.textContent = link.channel;
    if (link.isOfficial) {
      anchorLinkDom.textContent += " ✅";
      anchorLinkDom.setAttribute("title", "Official Artist Channel");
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
