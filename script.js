/* Chez COBA — interactions en JavaScript natif (aucune dépendance). */

const categories = [
  "Tout",
  "Fruits de mer",
  "Poissons",
  "Coquillages",
  "Suppléments",
  "Boissons",
  "Bières",
  "Vins & Spiritueux",
];

const images = {
  "Fruits de mer": "assets/hero.jpg",
  "Suppléments": "assets/frites.jpg",
  "Poissons": "assets/fish.jpg",
  "Coquillages": "assets/shells.jpg",
  "Boissons": "assets/drinks.jpg",
  "Bières": "assets/biere.jpg",
  "Vins & Spiritueux": "assets/alcol.jpg",
};

const formatNumber = (value) =>
  value.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ");

const price = (from, to) =>
  to
    ? `${formatNumber(from)} – ${formatNumber(to)} FCFA`
    : `${formatNumber(from)} FCFA`;

const buildDishes = (category, description, entries) =>
  entries.map(([name, cost]) => ({ name, cost, category, description }));

const dishes = [
  ...buildDishes(
    "Fruits de mer",
    "Brochette grillée au feu de bois, marinade maison aux herbes et citron vert.",
    [
      ["Brochette de calamar", price(1500)],
      ["Brochette de bernique (Kerr)", price(1500)],
      ["Brochette de crevette", price(3000)],
      ["Brochette de lotte", price(1500)],
      ["Brochette d'ormeaux", price(2000)],
    ],
  ),
  ...buildDishes("Suppléments", "Accompagnement préparé à la commande.", [
    ["Frites", price(1000)],
    ["Riz blanc", price(1000)],
    ["Attiéké", price(1000)],
    ["Aloco", price(2000)],
  ]),
  ...buildDishes(
    "Poissons",
    "Poisson entier grillé, prix selon la taille. Servi avec sauce oignon et citron.",
    [
      ["Thiof", price(5000, 15000)],
      ["Capitaine", price(5000, 10000)],
      ["Dorade", price(3000, 10000)],
      ["Sompate", price(4000, 10000)],
    ],
  ),
  ...buildDishes("Coquillages", "Coquillages frais du jour, servis nature ou cuisinés.", [
    ["Escargot", price(3500)],
    ["Huîtres", price(3000)],
    ["Coques", price(3000)],
    ["Moules", price(3500)],
    ["Oursins", price(2000)],
    ["Praires", price(5000)],
  ]),
  ...buildDishes("Boissons", "Boisson fraîche, jus locaux faits maison.", [
    ["Jus de bouye", price(1000)],
    ["Jus de bissap", price(1000)],
    ["Jus de gingembre", price(1000)],
    ["Jus de ditakh", price(2000)],
    ["Presséa", price(2000)],
    ["Mojito", price(4000)],
    ["Eau minérale", price(500, 1000)],
  ]),
  ...buildDishes("Bières", "Servie bien fraîche.", [
    ["Heineken", "Prix sur place"],
    ["Flag", "Prix sur place"],
    ["Gazelle", "Prix sur place"],
    ["Castel", "Prix sur place"],
  ]),
  ...buildDishes("Vins & Spiritueux", "À déguster avec modération.", [
    ["Ricard", "Prix sur place"],
    ["Whisky", "Prix sur place"],
    ["Pastis", "Prix sur place"],
    ["Gin tonic", "Prix sur place"],
    ["Bon de Bouquet", "Prix sur place"],
    ["Saint Sernin", "Prix sur place"],
    ["Guerrouane", "Prix sur place"],
    ["Muscadet", "Prix sur place"],
    ["Côte du Rhône", "Prix sur place"],
  ]),
];

const searchInput = document.querySelector("#search");
const filters = document.querySelector("#filters");
const dishList = document.querySelector("#dishes");
const emptyMessage = document.querySelector("#empty");
const dialog = document.querySelector("#dish-dialog");

let activeCategory = "Tout";

function createCard(dish) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card";
  card.setAttribute("aria-label", `Voir le détail de ${dish.name}`);

  const image = document.createElement("img");
  image.src = images[dish.category] || "assets/hero.jpg";
  image.alt = dish.name;
  image.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = dish.category;

  const title = document.createElement("h3");
  title.className = "card-title";

  const name = document.createElement("span");
  name.textContent = dish.name;

  const cost = document.createElement("span");
  cost.className = "card-price";
  cost.textContent = dish.cost;

  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = dish.description;

  title.append(name, cost);
  body.append(category, title, description);
  card.append(image, body);
  card.addEventListener("click", () => openDish(dish));
  return card;
}

function renderDishes() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const visible = dishes.filter(
    (dish) =>
      (activeCategory === "Tout" || dish.category === activeCategory) &&
      (!query || dish.name.toLocaleLowerCase("fr").includes(query)),
  );

  dishList.replaceChildren(...visible.map(createCard));
  emptyMessage.hidden = visible.length > 0;
}

function renderFilters() {
  filters.replaceChildren(
    ...categories.map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip";
      button.textContent = category;
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = category;
        renderFilters();
        renderDishes();
      });
      return button;
    }),
  );
}

function openDish(dish) {
  const dishImage = document.querySelector("#dish-image");
  dishImage.src = images[dish.category] || "assets/hero.jpg";
  dishImage.alt = dish.name;
  document.querySelector("#dish-category").textContent = dish.category;
  document.querySelector("#dish-title").textContent = dish.name;
  document.querySelector("#dish-description").textContent = dish.description;
  document.querySelector("#dish-price").textContent = dish.cost;
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

// Recherche et filtres
searchInput.addEventListener("input", renderDishes);
renderFilters();
renderDishes();

// Fenêtre de détail d'un plat
function closeDialog() {
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

document.querySelector(".dialog-close").addEventListener("click", closeDialog);
document.querySelector("#dish-book").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

// Menu mobile
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
});

// Animations d'apparition
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Retour en haut
const toTop = document.querySelector("#to-top");

window.addEventListener(
  "scroll",
  () => {
    toTop.classList.toggle("visible", window.scrollY > 400);
  },
  { passive: true },
);

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Formulaire : version de démonstration, sans envoi réseau.
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const status = document.querySelector("#form-status");

  status.textContent = `Merci ${data.get("name")} ! Votre demande est prête. Cette version statique n'envoie rien : utilisez l'application principale pour réserver.`;
  form.reset();
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
