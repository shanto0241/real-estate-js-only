// script.js - Main JS for RealEstatePro

// --- Theme Toggle (Light/Dark) ---
$(document).ready(function () {
  const themeToggle = $("#themeToggle");
  const body = $("body");
  // Load theme from localStorage
  if (localStorage.getItem("theme") === "dark") {
    body.addClass("dark");
    themeToggle.text("☀️");
  }
  themeToggle.on("click", function () {
    body.toggleClass("dark");
    if (body.hasClass("dark")) {
      localStorage.setItem("theme", "dark");
      themeToggle.text("☀️");
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.text("🌙");
    }
  });

  // --- Smooth Scroll for Internal Links ---
  $('a[href^="#"]').on("click", function (e) {
    const target = $(this.getAttribute("href"));
    if (target.length) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 60 }, 500);
    }
  });

  // --- Prepare for Property Data/Interactivity ---
  // (To be implemented: property search, featured listings, etc.)
});

// --- Fake Property Data ---
const properties = [
  {
    id: 1,
    title: "Modern Family House",
    location: "New York, NY",
    price: 1200000,
    type: "House",
    img: "assets/img/1.jpg",
    images: ["assets/img/1.jpg", "assets/img/1b.jpg"],
    description:
      "A beautiful modern family house in the heart of New York. 4 beds, 3 baths, spacious backyard.",
  },
  {
    id: 2,
    title: "Downtown Apartment",
    location: "San Francisco, CA",
    price: 950000,
    type: "Apartment",
    img: "assets/img/2.jpg",
    images: ["assets/img/2.jpg", "assets/img/2b.jpg"],
    description:
      "Stylish downtown apartment with city views. 2 beds, 2 baths, close to all amenities.",
  },
  {
    id: 3,
    title: "Luxury Condo",
    location: "Miami, FL",
    price: 1500000,
    type: "Condo",
    img: "assets/img/3.jpg",
    images: ["assets/img/3.jpg", "assets/img/3b.jpg"],
    description:
      "Luxury condo with ocean views. 3 beds, 2 baths, private pool and gym.",
  },
  {
    id: 4,
    title: "Suburban Retreat",
    location: "Austin, TX",
    price: 800000,
    type: "House",
    img: "assets/img/4.jpg",
    images: ["assets/img/4.jpg", "assets/img/4b.jpg"],
    description:
      "Quiet suburban home perfect for families. 5 beds, 4 baths, large garden.",
  },
  {
    id: 5,
    title: "Cozy Condo",
    location: "Seattle, WA",
    price: 700000,
    type: "Condo",
    img: "assets/img/5.jpg",
    images: ["assets/img/5.jpg", "assets/img/5b.jpg"],
    description:
      "Cozy condo in a great neighborhood. 2 beds, 1 bath, close to parks and schools.",
  },
  {
    id: 6,
    title: "Top-Rated Villa",
    location: "Los Angeles, CA",
    price: 2200000,
    type: "House",
    img: "assets/img/6.jpg",
    images: ["assets/img/6.jpg", "assets/img/6b.jpg"],
    description:
      "Award-winning villa with luxury amenities and stunning views. 5 beds, 5 baths, infinity pool.",
  },
  {
    id: 7,
    title: "Eco-Friendly Home",
    location: "Portland, OR",
    price: 980000,
    type: "House",
    img: "assets/img/7.jpg",
    images: ["assets/img/7.jpg", "assets/img/7b.jpg"],
    description:
      "Sustainable home with solar panels and green roof. 3 beds, 2 baths, energy efficient.",
  },
  {
    id: 8,
    title: "Pet-Heaven Apartment",
    location: "Denver, CO",
    price: 850000,
    type: "Apartment",
    img: "assets/img/8.jpg",
    images: ["assets/img/8.jpg", "assets/img/8b.jpg"],
    description:
      "Pet-friendly apartment with dog park access. 2 beds, 2 baths, close to trails.",
  },
  {
    id: 9,
    title: "Pet-Heaven Duplex",
    location: "Denver, CO",
    price: 850000,
    type: "Apartment",
    img: "assets/img/1.jpg",
    images: ["assets/img/8.jpg", "assets/img/8b.jpg"],
    description:
      "Pet-friendly apartment with dog park access. 2 beds, 2 baths, close to trails.",
  },
  {
    id: 10,
    title: "Eco-Friendly Duplex",
    location: "Denver, CO",
    price: 850000,
    type: "Apartment",
    img: "assets/img/6.jpg",
    images: ["assets/img/8.jpg", "assets/img/8b.jpg"],
    description:
      "Pet-friendly apartment with dog park access. 2 beds, 2 baths, close to trails.",
  },
  {
    id: 11,
    title: "Top-Rated Duplex",
    location: "Denver, CO",
    price: 850000,
    type: "Apartment",
    img: "assets/img/1.jpg",
    images: ["assets/img/8.jpg", "assets/img/8b.jpg"],
    description:
      "Pet-friendly apartment with dog park access. 2 beds, 2 baths, close to trails.",
  },
  {
    id: 11,
    title: "Top-Rated Aprtment",
    location: "Denver, CO",
    price: 850000,
    type: "Apartment",
    img: "assets/img/2.jpg",
    images: ["assets/img/8.jpg", "assets/img/8b.jpg"],
    description:
      "Pet-friendly apartment with dog park access. 2 beds, 2 baths, close to trails.",
  },
  {
    id: 12,
    title: "Eco-Friendly House",
    location: "Denver, CO",
    price: 850000,
    type: "Apartment",
    img: "assets/img/8.jpg",
    images: ["assets/img/8.jpg", "assets/img/8b.jpg"],
    description:
      "Pet-friendly apartment with dog park access. 2 beds, 2 baths, close to trails.",
  },
];

// --- Render Featured Properties on Home Page ---
function renderFeatured() {
  if ($("#propertyCards").length) {
    let html = "";
    // Grouped sections for special categories
    const topRated = properties.filter((p) =>
      p.title.toLowerCase().includes("top-rated")
    );
    const eco = properties.filter((p) =>
      p.title.toLowerCase().includes("eco-friendly")
    );
    const pet = properties.filter((p) =>
      p.title.toLowerCase().includes("pet-heaven")
    );
    const others = properties.filter(
      (p) =>
        !p.title.toLowerCase().includes("top-rated") &&
        !p.title.toLowerCase().includes("eco-friendly") &&
        !p.title.toLowerCase().includes("pet-heaven")
    );
    if (topRated.length) {
      html += '<h3 class="property-section-title">Top-Rated</h3>';
      topRated.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    if (eco.length) {
      html += '<h3 class="property-section-title">Eco-Friendly</h3>';
      eco.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    if (pet.length) {
      html += '<h3 class="property-section-title">Pet-Heaven</h3>';
      pet.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    if (others.length) {
      html += '<h3 class="property-section-title">Other Properties</h3>';
      others.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    $("#propertyCards").html(html);
  }
}

// --- Render All Properties on Listings Page ---
function renderListings(list) {
  if ($("#listingCards").length) {
    let html = "";
    // Grouped sections for special categories
    const topRated = list.filter((p) =>
      p.title.toLowerCase().includes("top-rated")
    );
    const eco = list.filter((p) =>
      p.title.toLowerCase().includes("eco-friendly")
    );
    const pet = list.filter((p) =>
      p.title.toLowerCase().includes("pet-heaven")
    );
    const others = list.filter(
      (p) =>
        !p.title.toLowerCase().includes("top-rated") &&
        !p.title.toLowerCase().includes("eco-friendly") &&
        !p.title.toLowerCase().includes("pet-heaven")
    );
    if (topRated.length) {
      html += '<h3 class="property-section-title">Top-Rated</h3>';
      topRated.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    if (eco.length) {
      html += '<h3 class="property-section-title">Eco-Friendly</h3>';
      eco.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    if (pet.length) {
      html += '<h3 class="property-section-title">Pet-Heaven</h3>';
      pet.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    if (others.length) {
      html += '<h3 class="property-section-title">Other Properties</h3>';
      others.forEach((p) => {
        html += `<div class="property-card">
          <img src="${p.img}" alt="${p.title}" class="property-img">
          <div class="property-info">
            <div class="property-title">${p.title}</div>
            <div class="property-location">${p.location}</div>
            <div class="property-price">$${p.price.toLocaleString()}</div>
            <a href="details.html?id=${
              p.id
            }" class="property-link">View Details</a>
          </div>
        </div>`;
      });
    }
    $("#listingCards").html(html);
  }
}

// --- Filter Properties on Listings Page ---
function filterProperties() {
  let min = parseInt($("#minPrice").val()) || 0;
  let max = parseInt($("#maxPrice").val()) || Infinity;
  let loc = $("#filterLocation").val().toLowerCase();
  let type = $("#filterType").val();
  let filtered = properties.filter(
    (p) =>
      p.price >= min &&
      p.price <= max &&
      (loc === "" || p.location.toLowerCase().includes(loc)) &&
      (type === "" || p.type === type)
  );
  renderListings(filtered);
}

// --- Render Property Details on Details Page ---
function renderDetails() {
  if ($("#propertyInfoDetail").length) {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get("id"));
    const prop = properties.find((p) => p.id === id);
    if (!prop) {
      $("#propertyInfoDetail").html("<p>Property not found.</p>");
      return;
    }
    // Carousel
    let carouselHtml = '<div class="carousel-inner">';
    prop.images.forEach((img, i) => {
      carouselHtml += `<img src="${img}" class="carousel-img" style="display:${
        i === 0 ? "block" : "none"
      }">`;
    });
    carouselHtml += "</div>";
    if (prop.images.length > 1) {
      carouselHtml +=
        '<button class="carousel-btn prev">&#8592;</button><button class="carousel-btn next">&#8594;</button>';
    }
    $("#propertyCarousel").html(carouselHtml);
    // Info
    $("#propertyInfoDetail").html(`
      <h2>${prop.title}</h2>
      <div class="property-location">${prop.location}</div>
      <div class="property-price">$${prop.price.toLocaleString()}</div>
      <div class="property-type">Type: ${prop.type}</div>
      <p>${prop.description}</p>
    `);
    // Carousel logic
    let idx = 0;
    const imgs = $("#propertyCarousel .carousel-img");
    $(".carousel-btn.next").on("click", function () {
      imgs.eq(idx).hide();
      idx = (idx + 1) % imgs.length;
      imgs.eq(idx).show();
    });
    $(".carousel-btn.prev").on("click", function () {
      imgs.eq(idx).hide();
      idx = (idx - 1 + imgs.length) % imgs.length;
      imgs.eq(idx).show();
    });
  }
}

// --- Form Validation (Contact & Inquiry) ---
function validateForm(form, nameSel, emailSel, msgSel, msgBoxSel) {
  $(form).on("submit", function (e) {
    e.preventDefault();
    const name = $(nameSel).val().trim();
    const email = $(emailSel).val().trim();
    const msg = $(msgSel).val().trim();
    let valid = true;
    let err = "";
    if (name.length < 2) {
      valid = false;
      err = "Please enter your name.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      valid = false;
      err = "Please enter a valid email.";
    } else if (msg.length < 5) {
      valid = false;
      err = "Message is too short.";
    }
    if (!valid) {
      $(msgBoxSel).text(err).css("color", "red");
    } else {
      $(msgBoxSel).text("Message sent!").css("color", "green");
      $(form)[0].reset();
    }
  });
}

// --- Search Functionality (All Pages) ---
function searchProperties(term) {
  term = term.trim().toLowerCase();
  if (!term) return properties;
  return properties.filter(
    (p) =>
      p.title.toLowerCase().includes(term) ||
      p.location.toLowerCase().includes(term)
  );
}

// Home Page Search
$(document).on("submit", "#searchForm", function (e) {
  e.preventDefault();
  const term = $("#searchInput").val();
  // Redirect to listings with search param
  window.location.href = "listings.html?search=" + encodeURIComponent(term);
});

// Listings Page Search (if search param present)
$(document).ready(function () {
  if ($("#listingCards").length) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get("search") || "";
    if (searchTerm) {
      $("#filterLocation").val(searchTerm);
      filterProperties();
    }
    // Add search bar to listings page header
    if (!$(".listings-search-bar").length) {
      $(".property-listings h2").after(`
        <form class="search-bar listings-search-bar" id="listingsSearchForm">
          <input type="text" placeholder="Search by city, address, or ZIP..." id="listingsSearchInput" value="${searchTerm}">
          <button type="submit" class="btn-primary">Search</button>
        </form>
      `);
    }
    $(document).on("submit", "#listingsSearchForm", function (e) {
      e.preventDefault();
      const term = $("#listingsSearchInput").val();
      $("#filterLocation").val(term);
      filterProperties();
    });
  }
});

// About & Contact Page Search (add to header, redirect to listings)
$(document).ready(function () {
  if ($(".about-page").length || $(".contact-page").length) {
    if (!$(".navbar .nav-container .header-search-bar").length) {
      $(".navbar .nav-container").append(`
        <form class="search-bar header-search-bar" id="headerSearchForm" style="margin-left:2rem;">
          <input type="text" placeholder="Search properties..." id="headerSearchInput" style="width:160px;">
          <button type="submit" class="btn-primary">Search</button>
        </form>
      `);
    }
    $(document).on("submit", "#headerSearchForm", function (e) {
      e.preventDefault();
      const term = $("#headerSearchInput").val();
      window.location.href = "listings.html?search=" + encodeURIComponent(term);
    });
  }
});

// Details Page Search (add to header, redirect to listings)
$(document).ready(function () {
  if ($(".details-page").length) {
    if (!$(".navbar .nav-container .header-search-bar").length) {
      $(".navbar .nav-container").append(`
        <form class="search-bar header-search-bar" id="headerSearchForm" style="margin-left:2rem;">
          <input type="text" placeholder="Search properties..." id="headerSearchInput" style="width:160px;">
          <button type="submit" class="btn-primary">Search</button>
        </form>
      `);
    }
    $(document).on("submit", "#headerSearchForm", function (e) {
      e.preventDefault();
      const term = $("#headerSearchInput").val();
      window.location.href = "listings.html?search=" + encodeURIComponent(term);
    });
  }
});

// --- Page Routing Logic ---
$(document).ready(function () {
  renderFeatured();
  renderListings(properties);
  renderDetails();
  // Listings filter
  $("#filterForm").on("submit", function (e) {
    e.preventDefault();
    filterProperties();
  });
  // Contact forms
  validateForm(
    "#mainContactForm",
    "#mainContactName",
    "#mainContactEmail",
    "#mainContactMessage",
    "#mainContactMsg"
  );
  validateForm(
    "#contactForm",
    "#contactName",
    "#contactEmail",
    "#contactMessage",
    "#contactMsg"
  );
});
