/* =========================================================
   FAVY S COLLECTION - script.js
   1. Settings and products   (edit this part)
   2. Helpers
   3. Product cards and filters
   4. Shopping bag
   5. Menu and animations
   ========================================================= */

/* ---------- 1. SETTINGS AND PRODUCTS ---------- */

// Nigerian number 07033237349 -> remove the first 0, add country code 234
const WHATSAPP_NUMBER = "2347033237349";

const CATEGORY_NAMES = {
  clothing: "Women's Clothing",
  workwear: "Office & Workwear",
  bags: "Handbags",
  shoes: "Shoes & Footwear",
  innerwear: "Bras & Innerwear",
  accessories: "Accessories"
};

// To use a real photo: put it in an "images" folder, then write
// image: "images/my-dress.jpg"
// To show a real price: change  price: null  to a number, e.g.  price: 15000
// The names below are SAMPLES. Replace them with real items.
const PRODUCTS = [
  {
    id: "evening-dress",
    name: "Adaeze Black Evening Dress",
    category: "clothing",
    price: null,
    image: "https://images.pexels.com/photos/15789824/pexels-photo-15789824.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Woman modelling a black dress"
  },
  {
    id: "beige-dress",
    name: "Amara Beige Occasion Dress",
    category: "clothing",
    price: null,
    image: "https://images.pexels.com/photos/16132083/pexels-photo-16132083/free-photo-of-a-woman-in-a-beige-dress-and-hat.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Beige dress styled with a wide-brimmed hat"
  },
  {
    id: "black-blazer",
    name: "Boardroom Black Blazer",
    category: "workwear",
    price: null,
    image: "https://images.pexels.com/photos/38581713/pexels-photo-38581713.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Woman in a black blazer"
  },
  {
    id: "office-outfit",
    name: "Ngozi Office Blazer Look",
    category: "workwear",
    price: null,
    image: "https://images.pexels.com/photos/36769030/pexels-photo-36769030.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Black blazer office outfit"
  },
  {
    id: "shoulder-tote",
    name: "Classic Beige Shoulder Tote",
    category: "bags",
    price: null,
    image: "https://images.pexels.com/photos/29793778/pexels-photo-29793778.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Beige leather tote bag worn on the shoulder"
  },
  {
    id: "stilettos",
    name: "Nude Stiletto Heels",
    category: "shoes",
    price: null,
    image: "https://images.pexels.com/photos/134064/pexels-photo-134064.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Beige stiletto high heels"
  },
  {
    id: "lace-set",
    name: "Soft Lace Lingerie Set",
    category: "innerwear",
    price: null,
    image: "https://images.pexels.com/photos/9132316/pexels-photo-9132316.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Lace lingerie set on a hanger"
  },
  {
    id: "accessory-set",
    name: "Finishing Touches Set",
    category: "accessories",
    price: null,
    image: "https://images.pexels.com/photos/2986445/pexels-photo-2986445.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Earrings, scarf and sunglasses arranged flat"
  }
];

/* ---------- 2. HELPERS ---------- */

// Builds a wa.me link with the message already typed
function whatsappLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

function priceLabel(price) {
  if (price === null) return "Contact us for price";
  return "\u20A6" + price.toLocaleString("en-NG");
}

function findProduct(id) {
  return PRODUCTS.find(function (product) { return product.id === id; });
}

// If a photo fails to load, show a soft placeholder instead of a broken icon
function handleBrokenImage(image) {
  image.classList.add("is-broken");
}
document.querySelectorAll("img").forEach(function (image) {
  image.addEventListener("error", function () { handleBrokenImage(image); });
  if (image.complete && image.naturalWidth === 0) handleBrokenImage(image);
});

/* ---------- 3. PRODUCT CARDS AND FILTERS ---------- */

// Demonstration photos come in several sizes, so phones can take a smaller one.
// Your own photos (for example "images/bag.jpg") are used as they are.
function smallerSizes(url) {
  if (!url.includes("images.pexels.com")) return "";
  const sizes = [350, 500, 700].map(function (width) {
    return url.replace(/w=\d+/, "w=" + width) + " " + width + "w";
  }).join(", ");
  return `srcset="${sizes}" sizes="(max-width: 600px) 50vw, 300px"`;
}

const grid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll("[data-filter]");

function renderProducts(filter) {
  const list = PRODUCTS.filter(function (product) {
    return filter === "all" || product.category === filter;
  });

  grid.innerHTML = list.map(function (product) {
    const message = "Hello FAVY S COLLECTION. I am interested in purchasing " +
      product.name + ". Please let me know if it is available and the price.";

    return `
      <article class="product">
        <div class="product__photo">
          <img src="${product.image}" ${smallerSizes(product.image)} alt="${product.alt}" loading="lazy" decoding="async">
        </div>
        <p class="product__category">${CATEGORY_NAMES[product.category]}</p>
        <h3>${product.name}</h3>
        <p class="product__price">${priceLabel(product.price)}</p>
        <button type="button" class="btn btn--dark" data-add="${product.id}">Add to bag</button>
        <a class="btn btn--line" href="${whatsappLink(message)}" target="_blank" rel="noopener">Order on WhatsApp</a>
      </article>`;
  }).join("");

  grid.querySelectorAll("img").forEach(function (image) {
    image.addEventListener("error", function () { handleBrokenImage(image); });
  });
}

function setFilter(filter) {
  filterButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  renderProducts(filter);
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () { setFilter(button.dataset.filter); });
});

// Category tiles and the campaign button also filter the shop
document.querySelectorAll("[data-filter-link]").forEach(function (link) {
  link.addEventListener("click", function () { setFilter(link.dataset.filterLink); });
});

/* ---------- 4. SHOPPING BAG ---------- */

const bagDialog = document.getElementById("bag");
const bagList = document.querySelector(".bag__list");
const bagEmpty = document.querySelector(".bag__empty");
const bagForm = document.querySelector(".bag__form");
const toast = document.querySelector(".toast");
const STORAGE_KEY = "favys-bag";

// The bag looks like this: { "stilettos": { qty: 2, size: "39", colour: "Nude" } }
let bag = loadBag();

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const clean = {};
    Object.keys(saved).forEach(function (id) {
      const item = saved[id];
      if (findProduct(id) && item && item.qty > 0) clean[id] = item;
    });
    return clean;
  } catch (error) {
    return {};
  }
}

function saveBag() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  } catch (error) {
    // Storage is blocked: the bag still works until the page is closed
  }
}

// Bags and accessories do not need a size
function needsSize(product) {
  return product.category !== "bags" && product.category !== "accessories";
}

// Makes text safe to place inside HTML
function escapeText(text) {
  return String(text || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function optionField(id, field, label, value) {
  return `<label>${label}<input data-id="${id}" data-field="${field}" maxlength="30" value="${escapeText(value)}"></label>`;
}

function renderBag() {
  const ids = Object.keys(bag);
  const count = ids.reduce(function (total, id) { return total + bag[id].qty; }, 0);

  document.querySelector("[data-bag-count]").textContent = count;
  document.querySelector(".bag-toggle").setAttribute("aria-label", "Open shopping bag, " + count + " items");
  bagEmpty.hidden = ids.length > 0;
  bagForm.hidden = ids.length === 0;

  bagList.innerHTML = ids.map(function (id) {
    const product = findProduct(id);
    return `
      <li class="bag-item">
        <img src="${product.image}" alt="">
        <div>
          <h3>${product.name}</h3>
          <p>${priceLabel(product.price)}</p>
          <div class="options">
            ${needsSize(product) ? optionField(id, "size", "Size", bag[id].size) : ""}
            ${optionField(id, "colour", "Colour", bag[id].colour)}
          </div>
          <div class="qty">
            <button type="button" data-change="-1" data-id="${id}" aria-label="Reduce quantity of ${product.name}">&minus;</button>
            <span>${bag[id].qty}</span>
            <button type="button" data-change="1" data-id="${id}" aria-label="Increase quantity of ${product.name}">+</button>
            <button type="button" class="qty__remove" data-remove="${id}">Remove</button>
          </div>
        </div>
      </li>`;
  }).join("");
}

function updateBag() {
  saveBag();
  renderBag();
}

let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 2200);
}

// "Add to bag" buttons
grid.addEventListener("click", function (event) {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = button.dataset.add;
  if (!bag[id]) bag[id] = { qty: 0, size: "", colour: "" };
  bag[id].qty = Math.min(bag[id].qty + 1, 99);
  updateBag();
  showToast(findProduct(id).name + " added to your bag");
});

// Plus, minus and remove buttons inside the bag
bagList.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.remove) {
    delete bag[button.dataset.remove];
  } else {
    const id = button.dataset.id;
    bag[id].qty = Math.min(bag[id].qty + Number(button.dataset.change), 99);
    if (bag[id].qty <= 0) delete bag[id];
  }
  updateBag();

  // Keep keyboard users inside the bag after the list is redrawn
  const same = bagList.querySelector('[data-id="' + button.dataset.id + '"][data-change="' + button.dataset.change + '"]');
  (same || bagDialog.querySelector(".bag__close")).focus();
});

// Remember the size and colour as the customer types
bagList.addEventListener("input", function (event) {
  const input = event.target;
  bag[input.dataset.id][input.dataset.field] = input.value;
  saveBag();
});

document.querySelector(".bag-toggle").addEventListener("click", function () {
  bagDialog.showModal();
});
document.querySelector(".bag__close").addEventListener("click", function () {
  bagDialog.close();
});
// Clicking the dark area outside the bag closes it
bagDialog.addEventListener("click", function (event) {
  if (event.target === bagDialog) bagDialog.close();
});

// Write the whole order into one WhatsApp message
bagForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = bagForm.elements.customer.value.trim();
  const area = bagForm.elements.area.value.trim();

  const lines = Object.keys(bag).map(function (id, index) {
    const product = findProduct(id);
    const item = bag[id];
    let line = (index + 1) + ". " + product.name + " x " + item.qty + " (" + priceLabel(product.price) + ")";
    if (needsSize(product) && item.size.trim()) line += ", size: " + item.size.trim();
    if (item.colour.trim()) line += ", colour: " + item.colour.trim();
    return line;
  });

  let message = "Hello FAVY S COLLECTION. I am interested in purchasing:\n\n" +
    lines.join("\n") +
    "\n\nPlease confirm availability, price and delivery charges.";
  if (name) message += "\nName: " + name;
  if (area) message += "\nDelivery area: " + area;

  // Opens WhatsApp. The bag is kept in case the message is not sent.
  const link = document.createElement("a");
  link.href = whatsappLink(message);
  link.target = "_blank";
  link.rel = "noopener";
  link.click();
});

/* ---------- 5. MENU AND ANIMATIONS ---------- */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuButton.addEventListener("click", function () {
  setMenu(!nav.classList.contains("is-open"));
});
nav.addEventListener("click", function (event) {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") setMenu(false);
});

// Sections fade in gently the first time they are scrolled into view
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-waiting");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".reveal").forEach(function (section) {
    section.classList.add("is-waiting");
    observer.observe(section);
  });
}

// Underline the menu link for the section being read
if ("IntersectionObserver" in window) {
  const links = nav.querySelectorAll("a");
  const spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (link) {
        if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  document.querySelectorAll("main section").forEach(function (section) { spy.observe(section); });
}

document.getElementById("year").textContent = new Date().getFullYear();

renderProducts("all");
renderBag();