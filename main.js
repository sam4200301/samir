/* -------------------------------------------------------------
   BGMI OFFICIAL WEBSITE - CORE LOGIC
   Features: Dynamic map selector, character explorer, video player,
             and an interactive mock redeem system.
---------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // 1. HEADER SCROLL EFFECT
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. MOBILE NAVIGATION MENU
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navbar = document.getElementById('navbar');
  const navLinksList = document.querySelectorAll('.nav-link');

  mobileNavToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
    // Toggle hamburger icon between lines and X close
    const icon = mobileNavToggle.querySelector('i');
    if (navbar.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars-staggered';
    }
  });

  // Close mobile navbar when clicking a nav link
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('active');
      const icon = mobileNavToggle.querySelector('i');
      icon.className = 'fa-solid fa-bars-staggered';
    });
  });

  // 3. NAV SCROLL ACTIVE TRACKING
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100; // offset

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });


  // 4. INTERACTIVE MAP EXPLORER DATA & SWITCHER
  const mapData = {
    erangel: {
      title: 'ERANGEL',
      desc: 'An 8x8 km military island occupied by Soviet forces, Erangel features open grasslands, dense forests, rolling hills, and urban city complexes. It is the birthplace of tactical battle royale, offering a perfect balance of sniper heights and close-quarter cities.',
      size: '8x8 KM',
      terrain: 'FOREST & GRASS',
      speed: 'MEDIUM PACE',
      coords: '45° N, 12° E',
      weather: 'DYNAMIC SUNSET',
      hotdrops: ['Pochinki', 'Military Base', 'School', 'Georgopol'],
      icon: 'fa-solid fa-mountain-sun',
      glowColor: 'rgba(255, 170, 0, 0.25)',
      hudColor: '#00ccff'
    },
    miramar: {
      title: 'MIRAMAR',
      desc: 'An expansive 8x8 km desert terrain with minimal foliage, featuring massive industrial structures, canyons, and vast open sands. Tactical gunplay in Miramar focuses on long-range sniper duels, vehicular high-speed chases, and ridge control.',
      size: '8x8 KM',
      terrain: 'DESERT & ROCKY',
      speed: 'SLOW & STRATEGIC',
      coords: '28° N, 105° W',
      weather: 'CLEAR SANDSTORM',
      hotdrops: ['Pecado', 'Hacienda del Patrón', 'Los Leones', 'San Martin'],
      icon: 'fa-solid fa-sun-plant-wilt',
      glowColor: 'rgba(230, 126, 34, 0.25)',
      hudColor: '#e67e22'
    },
    sanhok: {
      title: 'SANHOK',
      desc: 'A dense, wet 4x4 km rainforest island where close combat is inevitable. Sanhok is filled with ruins, swampy rivers, and thick green forestry. Fights here are extremely fast-paced, testing your reflexes and quick squad-wiping coordination.',
      size: '4x4 KM',
      terrain: 'RAINFOREST & SWAMP',
      speed: 'FAST & INTENSE',
      coords: '10° N, 110° E',
      weather: 'HEAVY RAIN & FOG',
      hotdrops: ['Bootcamp', 'Ruins', 'Paradise Resort', 'Camp Alpha'],
      icon: 'fa-solid fa-tree',
      glowColor: 'rgba(46, 204, 113, 0.25)',
      hudColor: '#2ecc71'
    },
    vikendi: {
      title: 'VIKENDI',
      desc: 'An isolated 6x6 km resort island blanketed in snow and ice, featuring high peaks, frozen lakes, and historic European castles. Vikendi has a distinct tracking system where players leave footprints and tyre marks in the snow, adding a cold-blooded stalking mechanic.',
      size: '6x6 KM',
      terrain: 'SNOW & CASTLES',
      speed: 'TACTICAL STEALTH',
      coords: '60° N, 30° E',
      weather: 'AURORA BOREALIS',
      hotdrops: ['Villa', 'Castle', 'Cosmodrome', 'Volnova'],
      icon: 'fa-solid fa-snowflake',
      glowColor: 'rgba(0, 204, 255, 0.25)',
      hudColor: '#00ffd5'
    }
  };

  const mapSelectButtons = document.querySelectorAll('.map-select-btn');
  const mapDisplayPanel = document.getElementById('mapDisplayPanel');
  const mapVisualArea = document.getElementById('mapVisualArea');
  const hudCoords = document.getElementById('hudCoords');
  const hudWeather = document.getElementById('hudWeather');
  const mapIconSilhouette = document.getElementById('mapIconSilhouette');
  const mapTitle = document.getElementById('mapTitle');
  const mapDesc = document.getElementById('mapDesc');
  const mapStatSize = document.getElementById('mapStatSize');
  const mapStatTerrain = document.getElementById('mapStatTerrain');
  const mapStatSpeed = document.getElementById('mapStatSpeed');
  const hotdropsList = document.getElementById('hotdropsList');

  mapSelectButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active from all buttons
      mapSelectButtons.forEach(btn => btn.classList.remove('active'));
      // Add active to current
      button.classList.add('active');

      const mapKey = button.getAttribute('data-map');
      const data = mapData[mapKey];

      if (data) {
        // Trigger fade animation
        mapDisplayPanel.style.animation = 'none';
        // Force reflow
        void mapDisplayPanel.offsetWidth;
        mapDisplayPanel.style.animation = 'panelFadeIn 0.5s ease-out';

        // Update Text
        mapTitle.textContent = data.title;
        mapDesc.textContent = data.desc;
        mapStatSize.textContent = data.size;
        mapStatTerrain.textContent = data.terrain;
        mapStatSpeed.textContent = data.speed;
        hudCoords.textContent = data.coords;
        hudWeather.textContent = data.weather;

        // Update Icons & Silhouettes
        mapIconSilhouette.innerHTML = `<i class="${data.icon}"></i>`;
        
        // Update Custom Glow and HUD colors
        document.querySelector('.map-radial-glow').style.background = `radial-gradient(circle, ${data.glowColor} 0%, transparent 70%)`;
        hudCoords.style.color = data.hudColor;
        hudWeather.style.color = data.hudColor;

        // Update Hotdrops badges
        hotdropsList.innerHTML = '';
        data.hotdrops.forEach(drop => {
          const badge = document.createElement('span');
          badge.className = 'hotdrop-badge';
          badge.textContent = drop;
          hotdropsList.appendChild(badge);
        });
      }
    });
  });


  // 5. INTERACTIVE CHARACTERS SELECTOR
  const characterData = {
    victor: {
      name: 'VICTOR',
      role: 'SUBMACHINE GUN EXPERT',
      bio: 'A battle-hardened war veteran who is a master with submachine guns. Victor reduces the reload speed of submachine guns by up to 10% when deployed in tactical zones, making him highly lethal in close-range ambush drops.',
      emblem: 'fa-solid fa-gun',
      stats: { tactical: 85, agility: 65, survival: 75, vehicle: 40 }
    },
    sara: {
      name: 'SARA',
      role: 'VEHICLE MECHANIC SPECIALIST',
      bio: 'An ingenious mechanical engineer who loves vehicles. Sara can reinforce vehicle armor and durability, reducing structural damage received while driving by 10%. Crucial for squads executing high-speed rotations.',
      emblem: 'fa-solid fa-car-rear',
      stats: { tactical: 60, agility: 75, survival: 55, vehicle: 95 }
    },
    carlo: {
      name: 'CARLO',
      role: 'ELITE BOUNTY HUNTER',
      bio: 'A highly sophisticated assassin and bounty hunter with master-class mobility. Carlo reduces squad fall damage by up to 24% using his shock-absorbing tactical jump suits, ideal for fighting across vertical rooftop structures.',
      emblem: 'fa-solid fa-shield-halved',
      stats: { tactical: 80, agility: 90, survival: 80, vehicle: 50 }
    },
    sophia: {
      name: 'SOPHIA',
      role: 'CYBER-TECH SECURITY SPECIALIST',
      bio: 'A tech prodigy who uses high-frequency radar sensors. Sophia increases scanning radius by 15%, allowing her to detect nearby active sound markers, vehicles, and air drop landing zones slightly ahead of her enemies.',
      emblem: 'fa-solid fa-microchip',
      stats: { tactical: 95, agility: 80, survival: 70, vehicle: 45 }
    }
  };

  const charThumbCards = document.querySelectorAll('.char-thumb-card');
  const charMainPanel = document.getElementById('charMainPanel');
  const charEmblem = document.getElementById('charEmblem');
  const charRoleBadge = document.getElementById('charRoleBadge');
  const charName = document.getElementById('charName');
  const charBio = document.getElementById('charBio');
  
  // Progress elements
  const statTacticalVal = document.getElementById('statTacticalVal');
  const statTacticalFill = document.getElementById('statTacticalFill');
  const statAgilityVal = document.getElementById('statAgilityVal');
  const statAgilityFill = document.getElementById('statAgilityFill');
  const statSurvivalVal = document.getElementById('statSurvivalVal');
  const statSurvivalFill = document.getElementById('statSurvivalFill');
  const statVehicleVal = document.getElementById('statVehicleVal');
  const statVehicleFill = document.getElementById('statVehicleFill');

  charThumbCards.forEach(card => {
    card.addEventListener('click', () => {
      // Remove active states
      charThumbCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const charKey = card.getAttribute('data-char');
      const data = characterData[charKey];

      if (data) {
        // Trigger fade animation
        charMainPanel.style.animation = 'none';
        void charMainPanel.offsetWidth;
        charMainPanel.style.animation = 'panelFadeIn 0.5s ease-out';

        // Update info
        charName.textContent = data.name;
        charRoleBadge.textContent = data.role;
        charBio.textContent = data.bio;
        charEmblem.innerHTML = `<i class="${data.emblem}"></i>`;

        // Update stats progress bars
        statTacticalVal.textContent = `${data.stats.tactical}%`;
        statTacticalFill.style.width = `${data.stats.tactical}%`;

        statAgilityVal.textContent = `${data.stats.agility}%`;
        statAgilityFill.style.width = `${data.stats.agility}%`;

        statSurvivalVal.textContent = `${data.stats.survival}%`;
        statSurvivalFill.style.width = `${data.stats.survival}%`;

        statVehicleVal.textContent = `${data.stats.vehicle}%`;
        statVehicleFill.style.width = `${data.stats.vehicle}%`;
      }
    });
  });


  // 6. VIDEO MODAL TRAILER SYSTEM
  const watchTrailerBtn = document.getElementById('watchTrailerBtn');
  const videoModal = document.getElementById('videoModal');
  const closeVideoBtn = document.getElementById('closeVideoBtn');
  const trailerIframe = document.getElementById('trailerIframe');
  
  // Official BGMI Launch Trailer YouTube Link
  const trailerUrl = 'https://www.youtube.com/embed/Pj1C4Puhh8w?autoplay=1&rel=0';

  watchTrailerBtn.addEventListener('click', () => {
    trailerIframe.setAttribute('src', trailerUrl);
    videoModal.classList.add('active');
  });

  const closeTrailer = () => {
    videoModal.classList.remove('active');
    trailerIframe.setAttribute('src', '');
  };

  closeVideoBtn.addEventListener('click', closeTrailer);
  
  // Close modal clicking outside container
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
      closeTrailer();
    }
  });


  // 7. MOCK CODE REDEEM SYSTEM
  const redeemForm = document.getElementById('redeemForm');
  const charIdInput = document.getElementById('charId');
  const redeemCodeInput = document.getElementById('redeemCode');
  
  const redeemModal = document.getElementById('redeemModal');
  const claimRewardBtn = document.getElementById('claimRewardBtn');
  
  // Elements inside redeem modal
  const rewardRarity = document.getElementById('rewardRarity');
  const rewardTitle = document.getElementById('rewardTitle');
  const rewardCharId = document.getElementById('rewardCharId');
  const rewardDesc = document.getElementById('rewardDesc');
  const rewardCrateIcon = document.getElementById('rewardCrateIcon');

  // Secret Redeem Codes Mock database
  const rewardsDb = {
    'BGMI2026': {
      title: 'Golden Warrior Outfit',
      rarity: 'LEGENDARY OUTFIT',
      rarityClass: 'rarity-legendary',
      icon: 'fa-solid fa-shirt',
      desc: 'Exclusive golden-plated reinforced battle combat outfit. Claimed successfully and delivered to your in-game mailbox!'
    },
    'EPICSKIN': {
      title: 'M416 Glacier Skin (Epic)',
      rarity: 'EPIC WEAPON SKIN',
      rarityClass: 'rarity-epic',
      icon: 'fa-solid fa-gun',
      desc: 'Legendary ice-enchanted crystal assault rifle blueprint skin. Claimed successfully and delivered to your in-game mailbox!'
    },
    'FREEUC': {
      title: '999 UC Crate Pack',
      rarity: 'MYTHICAL CURRENCY',
      rarityClass: 'rarity-legendary',
      icon: 'fa-solid fa-coins',
      desc: 'A premium heavy crate containing 999 Unknown Cash (UC) currency credits. Claimed successfully!'
    }
  };

  redeemForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const charId = charIdInput.value.trim();
    const enteredCode = redeemCodeInput.value.trim().toUpperCase();

    // 1. Basic validation
    if (!/^\d{5,12}$/.test(charId)) {
      alert('Error: Invalid Character ID! It must be a numerical ID containing 5 to 12 digits.');
      return;
    }

    // 2. Code check
    const reward = rewardsDb[enteredCode];
    if (reward) {
      // Setup reward modal details
      rewardCharId.textContent = charId;
      rewardTitle.textContent = reward.title;
      rewardRarity.textContent = reward.rarity;
      
      // Update custom rarity styling classes
      rewardRarity.className = 'reward-rarity-badge';
      rewardRarity.classList.add(reward.rarityClass);
      
      rewardCrateIcon.innerHTML = `<i class="${reward.icon}"></i>`;
      
      // Open modal
      redeemModal.classList.add('active');
    } else {
      alert('Error: Invalid Redeem Code! Try entering codes like BGMI2026, EPICSKIN, or FREEUC.');
    }
  });

  const closeRedeemModal = () => {
    redeemModal.classList.remove('active');
    // Clear form inputs
    redeemForm.reset();
  };

  claimRewardBtn.addEventListener('click', closeRedeemModal);
  
  // Close redeem modal clicking outside
  redeemModal.addEventListener('click', (e) => {
    if (e.target === redeemModal) {
      closeRedeemModal();
    }
  });

  // 8. SIMPLE ANIMATION ON SCROLL (Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  // Add observer to sections and grids
  const animatedElements = document.querySelectorAll('.news-card, .map-explorer-layout, .character-showcase-layout, .redeem-card, .esports-layout');
  animatedElements.forEach(el => {
    el.classList.add('animate-scroll');
    scrollObserver.observe(el);
  });

});
