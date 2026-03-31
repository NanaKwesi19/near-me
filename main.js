
const sampleBusinesses = [
  {
    id: 1,
    name: "Ekad Pharmacy",
    serviceType: "pharmacy",
    location: "kotei",
    locationArea: "kotei Astro Turf Park",
    workingHours: "Mon - Sat: 7am - 9pm",
    phone: "+233 55 760 4404",
    image: "images/Ekad pharmacy.jpg"
  },
  {
    id: 2,
    name: "Laud K Pharmacy",
    serviceType: "pharmacy",
    location: "Boadi",
    locationArea: "Boadi junction",
    workingHours: "Mon - sun: 7am - 11pm",
    phone: "+233 20 844 0770",
    image: "images/laud.jpg"
  },
  {
    id: 3,
    name: "The hair bar",
    serviceType: "salon",
    location: "kotei",
    locationArea: "kotei raod opposite benab filling station",
    workingHours: "Mon - Sat: 7am - 10pm",
    phone: "+233 24 304 3594",
    image: "images/hair_bar.jpg"
  },
  {
    id: 4,
    name: "Rossyan hair and beauty",
    serviceType: "salon",
    location: "Ayeduase",
    locationArea: "Ayeduase newsite , bridge",
    workingHours: "Mon - Sat: 8am - 10pm",
    phone: "+233 55 458 8778",
    image: "images/Rossyan.jpg"
  },
  {
    id: 5,
    name: "Essence Laundry",
    serviceType: "laundry",
    location: "kotei",
    locationArea: "kotei Deduako,new DND Academy,9th lane",
    workingHours: "Mon - Sun: 7am - 8pm",
    phone: "+233 54 790 0014",
    image: "images/Essence.jpg"
  },
  {
    id: 6,
    name: "Luxx laundry",
    serviceType: "laundry",
    location: "Ayeduase",
    locationArea: "Close to victory towers",
    workingHours: "Mon - sun: 7am - 5pm",
    phone: "+233 32 206 7232",
    image: "images/luxx.jpg"
  },
  {
    id: 7,
    name: "Kim Nais & laundry",
    serviceType: "laundry",
    location: "kotei",
    locationArea: "",
    workingHours: "Mon - sat: 8am - 10pm",
    phone: "+233 20 421 1804",
    image: "images/kim.jpg"
  },
  {
    id: 8,
    name: "EZ laundry",
    serviceType: "laundry",
    location: "Campus",
    locationArea: "Adjacent KFC",
    workingHours: "Mon - sun: 7am - 8pm",
    phone: "+233 53 508 8626",
    image: "images/EZ.jpg"
  },
  {
    id: 9,
    name: "Mediking pharmacy",
    serviceType: "pharmacy",
    location: "campus",
    locationArea: "",
    workingHours: "Mon - sun: 7am - 10pm",
    phone: "+233 24 367 4050",
    image: "images/Mediking.jpg"
  },
  {
    id: 10,
    name: "Gasto Pharmacy",
    serviceType: "pharmacy",
    location: "Afrifa",
    locationArea: "Afrifa Junction",
    workingHours: "Mon - sun: 8am - 10pm",
    phone: "+233 53 778 4963",
    image: "images/Gasto.jpg"
  },
  {
    id: 11,
    name: "Men's Hub",
    serviceType: "salon",
    location: "Afrifa",
    locationArea: "Afrifa junction",
    workingHours: "Tues - sun: 9am - 9pm",
    phone: "+233 55 406 5183",
    image: "images/Men.jpg"
  },
  {
    id: 12,
    name: "Jose lounge",
    serviceType: "salon",
    location: "Kotei",
    locationArea: " Opposite Franco Main hostel",
    workingHours: "Mon - sun: 8am - 10pm",
    phone: "+233 55 048 1837",
    image: "images/lounge.jpg"
  },
  {
    id: 13,
    name: "AB cleans",
    serviceType: "laundry",
    location: "Ayeduase",
    locationArea: "",
    workingHours: "Mon - sat: 8am - 6pm",
    phone: "+233 24 345 2613",
    image: "images/AB cleans.jpg"
  },
  {
    id: 14,
    name: "Max Avenue Laundry Services",
    serviceType: "laundry",
    location: "kotei",
    locationArea: "Adjacent orazin hostel",
    workingHours: "Mon - sat: 8am - 6pm",
    phone: "+233 24 612 6667",
    image: "images/Max.jpg"
  },
  {
    id: 15,
    name: "Nailed by AJ",
    serviceType: "salon",
    location: "Ayeduase",
    locationArea: "Kairos chronos",
    workingHours: "Mon - sun: 9am - 10pm",
    phone: "+233 24 528 3324",
    image: "images/Nailed.jpg"
  },
  {
    id: 16,
    name: "2GEE",
    serviceType: "salon",
    location: "Ayeduase",
    locationArea: "Near Frontine court",
    workingHours: "Mon - sun: 9am - 10pm",
    phone: "+233 24 535 8026",
    image: "images/2Gee.jpg"
  },
  {
    id: 17,
    name: "New page",
    serviceType: "repairs",
    location: "Ayeduase",
    locationArea: "Near FEngineering gate",
    workingHours: "Mon - sat: 9am - 10pm",
    phone: "+233 25 707 9329",
    image: "images/New page.jpg"
  },


];

// 

// 
// INITIALIZE – seed sample data if first time
// 
function initData() {
  localStorage.setItem('nm_businesses', JSON.stringify(sampleBusinesses));
  if (!localStorage.getItem('nm_users')) {
    localStorage.setItem('nm_users', JSON.stringify([]));
  }
}

// 
// AUTH HELPERS
// 

// Get currently logged-in user
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('nm_currentUser')) || null;
}

// Get all registered users
function getUsers() {
  return JSON.parse(localStorage.getItem('nm_users')) || [];
}

// Save users list
function saveUsers(users) {
  localStorage.setItem('nm_users', JSON.stringify(users));
}

// Check if user is logged in
function isLoggedIn() {
  return getCurrentUser() !== null;
}

// Log out
function logout() {
  localStorage.removeItem('nm_currentUser');
  window.location.href = 'index.html';
}

// 
// NAVBAR – update based on login state
// 
function updateNavbar() {
  const navAuth = document.getElementById('navAuth');
  const navUser = document.getElementById('navUser');
  const navUserName = document.getElementById('navUserName');
  const logoutBtn = document.getElementById('logoutBtn');

  const user = getCurrentUser();

  if (user) {
    // User is logged in — show name + logout
    if (navAuth) navAuth.classList.add('hidden');
    if (navUser) navUser.classList.remove('hidden');
    if (navUserName) navUserName.textContent = user.name;
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
  } else {
    // Not logged in — show login/signup buttons
    if (navAuth) navAuth.classList.remove('hidden');
    if (navUser) navUser.classList.add('hidden');
  }
}

// 
// PASSWORD TOGGLE + FORGOT PASSWORD
// 
function initAuthExtras() {

  // Toggle login password visibility
  const toggleLogin = document.getElementById('toggleLoginPassword');
  const loginPasswordInput = document.getElementById('loginPassword');
  const toggleLoginIcon = document.getElementById('toggleLoginIcon');

  if (toggleLogin) {
    toggleLogin.addEventListener('click', function () {
      const isPassword = loginPasswordInput.type === 'password';
      loginPasswordInput.type = isPassword ? 'text' : 'password';
      toggleLoginIcon.className = isPassword ? 'fa fa-eye-slash' : 'fa fa-eye';
    });
  }

  // Toggle register password visibility
  const toggleRegister = document.getElementById('toggleRegisterPassword');
  const registerPasswordInput = document.getElementById('registerPassword');
  const toggleRegisterIcon = document.getElementById('toggleRegisterIcon');

  if (toggleRegister) {
    toggleRegister.addEventListener('click', function () {
      const isPassword = registerPasswordInput.type === 'password';
      registerPasswordInput.type = isPassword ? 'text' : 'password';
      toggleRegisterIcon.className = isPassword ? 'fa fa-eye-slash' : 'fa fa-eye';
    });
  }

  // Forgot password modal
  const forgotLink  = document.getElementById('forgotLink');
  const forgotModal = document.getElementById('forgotModal');
  const modalClose  = document.getElementById('modalClose');
  const resetBtn    = document.getElementById('resetBtn');

  if (forgotLink) {
    forgotLink.addEventListener('click', function (e) {
      e.preventDefault();
      forgotModal.classList.remove('hidden');
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', function () {
      forgotModal.classList.add('hidden');
    });
  }

  // Close modal when clicking outside
  if (forgotModal) {
    forgotModal.addEventListener('click', function (e) {
      if (e.target === forgotModal) {
        forgotModal.classList.add('hidden');
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      const email = document.getElementById('resetEmail').value.trim();

      if (!email) {
        alert('Please enter your email address.');
        return;
      }

      const users = getUsers();
      const user  = users.find(u => u.email === email.toLowerCase());

      if (!user) {
        alert('No account found with that email address.');
        return;
      }

      // Since we have no backend we just show a success message
      alert('Password reset instructions have been sent to ' + email);
      forgotModal.classList.add('hidden');
    });
  }
}

// 
// CTA / SIGN UP BUTTON – hide if logged in
// 
function updateCtaButton() {
  const ctaLoggedOut = document.getElementById('ctaLoggedOut');
  const ctaLoggedIn  = document.getElementById('ctaLoggedIn');
  const ctaUserName  = document.getElementById('ctaUserName');

  const user = getCurrentUser();

  if (user) {
    // User is logged in
    if (ctaLoggedOut) ctaLoggedOut.classList.add('hidden');
    if (ctaLoggedIn)  ctaLoggedIn.classList.remove('hidden');
    if (ctaUserName)  ctaUserName.textContent = user.name;
  } else {
    // User is logged out
    if (ctaLoggedOut) ctaLoggedOut.classList.remove('hidden');
    if (ctaLoggedIn)  ctaLoggedIn.classList.add('hidden');
  }
}

// 
// PROTECTED PAGES
// Pages that require login before accessing
// 
const protectedPages = ['services.html', 'results.html', 'add-business.html', 'contact.html'];

function guardPage() {
  const fullPath = window.location.href;
  const pathname = window.location.pathname;

  const isProtected = protectedPages.some(function(page) {
    return pathname.endsWith(page) || fullPath.includes(page);
  });

  if (isProtected && !isLoggedIn()) {
    localStorage.setItem('nm_redirect', fullPath);

    // Get the base URL to handle Netlify properly
    const base = window.location.origin + 
                 window.location.pathname.substring(0, 
                 window.location.pathname.lastIndexOf('/') + 1);

    window.location.href = base + 'login.html';
  }
}
// 
// SEARCH – redirect to login if not logged in
// 
function initSearch() {
  // Homepage search button
  const heroSearchBtn = document.getElementById('heroSearchBtn');
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener('click', function () {
      handleSearch('heroServiceInput', 'heroLocationSelect');
    });
  }

  // Homepage search input — trigger login check on click
  const heroInput = document.getElementById('heroServiceInput');
  if (heroInput) {
    heroInput.addEventListener('click', function () {
      if (!isLoggedIn()) {
        localStorage.setItem('nm_redirect', window.location.href);
        window.location.href = 'login.html';
      }
    });
    heroInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') handleSearch('heroServiceInput', 'heroLocationSelect');
    });
  }

  // Results page search button
  const resultsSearchBtn = document.getElementById('resultsSearchBtn');
  if (resultsSearchBtn) {
    resultsSearchBtn.addEventListener('click', function () {
      handleSearch('resultsServiceInput', 'resultsLocationSelect');
    });
  }
}

function handleSearch(inputId, selectId) {
  if (!isLoggedIn()) {
    localStorage.setItem('nm_redirect', window.location.href);
    // Use full URL for mobile compatibility
    const base = window.location.origin + 
             window.location.pathname.substring(0, 
             window.location.pathname.lastIndexOf('/') + 1);
window.location.href = base + 'login.html';
    return;
  }

  const service = document.getElementById(inputId).value.trim().toLowerCase();
  const location = document.getElementById(selectId).value.toLowerCase();
  

  // Build query string and go to results page
  const params = new URLSearchParams();
  if (service)  params.set('service', service);
  if (location) params.set('location', location);

  window.location.href = 'results.html?' + params.toString();
}

// 
// RESULTS PAGE – filter and display businesses
// 
function initResultsPage() {
  const resultsList = document.getElementById('resultsList');
  if (!resultsList) return;

  // Read query params from URL
  const params = new URLSearchParams(window.location.search);
  const serviceQuery  = params.get('service')  || params.get('category') || '';
  const locationQuery = params.get('location') || '';

  // Pre-fill the search inputs with what was searched
  const serviceInput  = document.getElementById('resultsServiceInput');
  const locationSelect = document.getElementById('resultsLocationSelect');
  if (serviceInput)   serviceInput.value  = serviceQuery;
  if (locationSelect) locationSelect.value = locationQuery;

  // Update results title
  const resultsTitle = document.getElementById('resultsTitle');
  if (resultsTitle) {
    if (serviceQuery) {
      resultsTitle.textContent = `Results for "${serviceQuery}"` + (locationQuery ? ` in ${capitalize(locationQuery)}` : '');
    }
  }

  // Get all businesses from localStorage
  const businesses = JSON.parse(localStorage.getItem('nm_businesses')) || [];

  // FILTER LOGIC
// Filter by service type (partial match) AND location (exact match)
const filtered = businesses.filter(function (biz) {
  const normalizedQuery = serviceQuery.replace(/s$/, '');
  const matchService  = serviceQuery  ? biz.serviceType.toLowerCase().includes(normalizedQuery) : true;
  const matchLocation = locationQuery ? biz.location.toLowerCase() === locationQuery : true;
  return matchService && matchLocation;
});
//  

  // Update count
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    resultsCount.textContent = filtered.length + ' result(s) found';
  }

  // Display results or no-results message
  if (filtered.length === 0) {
    const noResults = document.getElementById('noResults');
    if (noResults) noResults.classList.remove('hidden');
  } else {
    filtered.forEach(function (biz) {
      resultsList.appendChild(createListingCard(biz));
    });
  }
}


// SERVICES PAGE – display ALL businesses
function initServicesPage() {
  const container = document.getElementById('servicesListContainer');
  if (!container) return;

  const businesses = JSON.parse(localStorage.getItem('nm_businesses')) || [];

  if (businesses.length === 0) {
    container.innerHTML = '<p style="text-align:center; color: var(--text-light); padding: 48px;">No services listed yet.</p>';
    return;
  }

  businesses.forEach(function (biz) {
    container.appendChild(createListingCard(biz));
  });
}


function createListingCard(biz) {
  const card = document.createElement('div');
  card.className = 'service-listing-card';

  card.innerHTML = `
    <div class="listing-image">
      <img src="${biz.image || 'images/placeholder.jpg'}" alt="${biz.name}" onerror="this.src='images/placeholder.jpg'" />
    </div>
    <div class="listing-info">
      <h3>${biz.name}</h3>
      <p><i class="fa fa-tag"></i> ${capitalize(biz.serviceType)}</p>
      <p><i class="fa fa-location-dot"></i> ${capitalize(biz.location)}</p>
      ${biz.workingHours ? `<p><i class="fa fa-clock"></i> ${biz.workingHours}</p>` : ''}
      ${biz.phone ? `<p><i class="fa fa-phone"></i> ${biz.phone}</p>` : ''}
    </div>
    <div class="listing-action">
      <a href="tel:${biz.phone}" class="btn-call">Call Now</a>
    </div>
  `;

  return card;
}

// ADD BUSINESS FORM
function initAddBusiness() {
  const form = document.getElementById('businessForm');
  if (!form) return;

  // Photo preview
  const shopPhoto = document.getElementById('shopPhoto');
  const photoPreview = document.getElementById('photoPreview');

  if (shopPhoto) {
    shopPhoto.addEventListener('change', function () {
      const file = shopPhoto.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          photoPreview.innerHTML = `<img src="${e.target.result}" alt="Shop Preview" />`;
          // Save base64 image temporarily
          photoPreview.dataset.image = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

   const name         = document.getElementById('businessName').value.trim();
const serviceType  = document.getElementById('serviceType').value.trim().toLowerCase();
const locationArea = document.getElementById('locationArea').value.trim();
const locationCity = document.getElementById('locationCity').value.trim().toLowerCase();
const location     = locationCity;
const workingHours = document.getElementById('workingHours').value.trim();
const phone        = document.getElementById('phoneNumber').value.trim();
const image        = photoPreview ? photoPreview.dataset.image || '' : '';

    // Basic validation
    if (!name || !serviceType || !locationCity || !phone) {
      alert('Please fill in all required fields.');
      return;
    }

    // Build new business object
    const newBusiness = {
  id: Date.now(),
  name,
  serviceType,
  location,
  locationArea,
  workingHours,
  phone,
  image
};

    // Save to localStorage
    const businesses = JSON.parse(localStorage.getItem('nm_businesses')) || [];
    businesses.push(newBusiness);
    localStorage.setItem('nm_businesses', JSON.stringify(businesses));

    // Success alert
    alert('Your service has been successfully added!');

    // Reset form
    form.reset();
    if (photoPreview) {
      photoPreview.innerHTML = '<i class="fa fa-camera"></i>';
      delete photoPreview.dataset.image;
    }
  });
}

// LOGIN FORM
function initLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email    = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const user  = users.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (!user) {
      alert('Incorrect email or password. Please try again.');
      return;
    }

    // Save logged-in user to localStorage
    localStorage.setItem('nm_currentUser', JSON.stringify(user));

    // Redirect: go back to where they came from, or homepage
    const redirect = localStorage.getItem('nm_redirect') || 'index.html';
    localStorage.removeItem('nm_redirect');
    window.location.href = redirect;
  });
}

// REGISTER FORM
function initRegister() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get values
    const nameInput     = document.getElementById('registerName');
    const emailInput    = document.getElementById('registerEmail');
    const passwordInput = document.getElementById('registerPassword');

    if (!nameInput || !emailInput || !passwordInput) {
      alert('Form fields not found. Please refresh the page.');
      return;
    }

    const name     = nameInput.value.trim();
    const email    = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    // Basic validation
    if (!name) {
      alert('Please enter your full name.');
      return;
    }

    if (!email) {
      alert('Please enter your email address.');
      return;
    }

    if (!password) {
      alert('Please enter a password.');
      return;
    }

    if (password.length < 6) {
      alert('Password must be at least 6 characters.');
      return;
    }

    const users = getUsers();

    // Check if email already registered
    const exists = users.find(function (u) { return u.email === email; });
    if (exists) {
      alert('An account with this email already exists. Please login.');
      window.location.href = 'login.html';
      return;
    }

    // Create new user
    const newUser = { id: Date.now(), name: name, email: email, password: password };
    users.push(newUser);
    saveUsers(users);

    // Auto login after registering
    localStorage.setItem('nm_currentUser', JSON.stringify(newUser));

    // Success message
    alert('Account created successfully! Welcome to NearMe!');

    // Redirect: go back to where they came from, or homepage
    const redirect = localStorage.getItem('nm_redirect') || 'index.html';
    localStorage.removeItem('nm_redirect');
    window.location.href = redirect;
  });
}

// HAMBURGER MENU (mobile)
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  const navAuth   = document.getElementById('navAuth');
  const navUser   = document.getElementById('navUser');
  const btnAdd    = document.querySelector('.btn-add-business');

  if (!hamburger) return;

  hamburger.addEventListener('click', function () {
    navLinks && navLinks.classList.toggle('open');

    // Show correct auth state in mobile menu
    if (isLoggedIn()) {
      navUser && navUser.classList.toggle('open');
    } else {
      navAuth && navAuth.classList.toggle('open');
    }

    btnAdd && btnAdd.classList.toggle('open');
  });
}

// CONTACT FORM
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    const name    = document.getElementById('contactName').value.trim();
    const email   = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name) { e.preventDefault(); alert('Please enter your name.'); return; }
    if (!email) { e.preventDefault(); alert('Please enter your email.'); return; }
    if (!subject) { e.preventDefault(); alert('Please enter a subject.'); return; }
    if (!message) { e.preventDefault(); alert('Please enter your message.'); return; }
  });
}

// UTILITY
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// INIT — runs on every page load
document.addEventListener('DOMContentLoaded', function () {
  initData();
  guardPage();
  updateNavbar();
  updateCtaButton();
  initSearch();
  initResultsPage();
  initServicesPage();
  initAddBusiness();
  initLogin();
  initRegister();
  initHamburger();
  initContactForm();
  initAuthExtras();
});