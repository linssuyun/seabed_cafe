<?php
require 'db.php';
$foodsResult = $conn->query("SELECT * FROM foods ORDER BY id ASC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Seabed cafe | Virtual Restaurant for Students</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  
  <!-- CSS Frameworks & Fonts -->
  <link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  
  <!-- Custom Stylesheet (Ocean Theme by Member D & Base Structure by Member A) -->
  <link rel="stylesheet" href="css/style.css">
</head>

<body class="w3-content" style="max-width:1600px">

  <!-- =====================================================================
       [MEMBER A] SIDEBAR NAVIGATION (Desktop: Fixed Left / Mobile: Drawer)
       Based on Nature Portfolio Template Sidebar Mechanism
       ===================================================================== -->
  <nav class="w3-sidebar w3-collapse aqua-sidebar w3-animate-left" style="z-index:3;width:300px" id="mySidebar">
    <div class="sidebar-content">
      <!-- Brand / Logo Area -->
      <div class="brand-container">
        <button onclick="w3_close()" class="w3-button w3-hide-large w3-right w3-large" title="Close menu" style="color:var(--color-ocean-dark)">&times;</button>
        <a href="#home">
          <img src="images/seabed_logo.png" alt="Seabed cafe Logo" class="brand-logo-img">
        </a>
        <div class="sidebar-hours">
          <span class="feature-pill"><i class="fa fa-clock-o"></i> Open 11:00 AM – 2:00 AM</span>
        </div>
      </div>

      <!-- Floating Bubbles Animation (Under Logo) -->
      <div class="sidebar-bubbles" aria-hidden="true">
        <span class="sidebar-bubble b1"></span>
        <span class="sidebar-bubble b2"></span>
        <span class="sidebar-bubble b3"></span>
        <span class="sidebar-bubble b4"></span>
        <span class="sidebar-bubble b5"></span>
        <span class="sidebar-bubble b6"></span>
        <span class="sidebar-bubble b7"></span>
        <span class="sidebar-bubble b8"></span>
        <span class="sidebar-bubble b9"></span>
        <span class="sidebar-bubble b10"></span>
        <span class="sidebar-bubble b11"></span>
        <span class="sidebar-bubble b12"></span>
        <span class="sidebar-bubble b13"></span>
        <span class="sidebar-bubble b14"></span>
        <span class="sidebar-bubble b15"></span>
      </div>

      <!-- Navigation Links -->
      <div class="w3-bar-block" style="padding:12px 0;">
        <a href="#menu-section" onclick="w3_close()" class="w3-bar-item aqua-nav-link">
          <i class="fa fa-cutlery"></i> Our Menu
        </a>
        <a href="#fish-game" onclick="w3_close()" class="w3-bar-item aqua-nav-link">
          <svg class="nav-fish-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M1.5 12C4 8 7.500 6.500 11 6.500c3.200 0 6 1.700 7.500 5.500-1.500 3.800-4.300 5.500-7.500 5.500-3.500 0-7-1.500-9.500-5.500Z" fill="currentColor"/>
            <path d="M17 12 23 6.500v11Z" fill="currentColor"/>
            <circle cx="6.500" cy="11" r="1.200" fill="#fff"/>
          </svg> Can't Decide? Catch a Fish!
        </a>
        <a href="#about-us" onclick="w3_close()" class="w3-bar-item aqua-nav-link">
          <i class="fa fa-info-circle"></i> About Us
        </a>
      </div>


      <!-- Coupon Lucky Spin trigger (opens the enlarged slot machine popup) -->
      <div class="sidebar-slot-wrap">
        <button type="button" class="ribbonfish-button sidebar-slot-btn" id="openSlotBtn" data-open-slot aria-haspopup="dialog" aria-label="Coupon Lucky Spin">
          <svg class="ribbonfish-art ribbonfish-dream" id="rfSvg" viewBox="0 0 300 74" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="rf-body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#7f9fef"/>
                <stop offset=".3" stop-color="#cfe2ff"/>
                <stop offset=".52" stop-color="#f7fcff"/>
                <stop offset=".78" stop-color="#e6d6ff"/>
                <stop offset="1" stop-color="#ffcfe8"/>
              </linearGradient>
              <linearGradient id="rf-iri" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="294" y2="0">
                <stop offset="0" stop-color="#9ff0ff" stop-opacity=".75"/>
                <stop offset=".45" stop-color="#d9c4ff" stop-opacity=".5"/>
                <stop offset=".8" stop-color="#ffc6e4" stop-opacity=".6"/>
                <stop offset="1" stop-color="#b9f3ff" stop-opacity=".5"/>
              </linearGradient>
              <linearGradient id="rf-shine" gradientUnits="userSpaceOnUse" x1="-40" y1="0" x2="50" y2="0">
                <stop offset="0" stop-color="#fff" stop-opacity="0"/>
                <stop offset=".5" stop-color="#fff" stop-opacity=".85"/>
                <stop offset="1" stop-color="#fff" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="rf-fin" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stop-color="#d9c6ff" stop-opacity=".9"/>
                <stop offset="1" stop-color="#9fe9ff" stop-opacity=".25"/>
              </linearGradient>
              <clipPath id="rf-clip"><path data-rf="body"/></clipPath>
            </defs>

            <!-- twinkles + bubbles (CSS animated) -->
            <path class="rf-spark" d="M272 8L273.3 11.7L277 13L273.3 14.3L272 18L270.7 14.3L267 13L270.7 11.7Z" fill="#b9a4ff"/>
            <path class="rf-spark s2" d="M286 54L287 57L290 58L287 59L286 62L285 59L282 58L285 57Z" fill="#7fd6ff"/>
            <path class="rf-spark s3" d="M182 62.5L183.1 65.9L186.5 67L183.1 68.1L182 71.5L180.9 68.1L177.5 67L180.9 65.9Z" fill="#ff9fcf"/>
            <path class="rf-spark s4" d="M96 64.4L96.9 67.1L99.6 68L96.9 68.9L96 71.6L95.1 68.9L92.4 68L95.1 67.1Z" fill="#a0b4ff"/>
            <circle class="rf-bubble" cx="5" cy="40" r="1.9" fill="none" stroke="#7cc8ee" stroke-width=".9"/>
            <circle class="rf-bubble b2" cx="3" cy="40" r="1.2" fill="none" stroke="#b9a4ff" stroke-width=".8"/>

            <!-- the fish: every shape below is redrawn by initRibbonFish() in main.js -->
            <path data-rf="fin" fill="url(#rf-fin)" stroke="#b9a9f5" stroke-opacity=".55" stroke-width=".7" stroke-linejoin="round"/>
            <path data-rf="rays" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".6"/>
            <path data-rf="body" fill="url(#rf-body)" stroke="#7c9be6" stroke-width="1.1" stroke-linejoin="round"/>
            <g clip-path="url(#rf-clip)">
              <path data-rf="body" fill="url(#rf-iri)"/>
              <path data-rf="body" fill="url(#rf-shine)"/>
              <path data-rf="belly" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>
              <path data-rf="back" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.2" stroke-linecap="round"/>
            </g>
            <path data-rf="gill" fill="none" stroke="#8fa8ea" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/>
            <path data-rf="mouth" fill="none" stroke="#7c8fd8" stroke-width="1" stroke-linecap="round"/>
            <path data-rf="pec" fill="#ffd3ec" fill-opacity=".7" stroke="#d9a9e8" stroke-opacity=".8" stroke-width=".7" stroke-linejoin="round"/>
            <g id="rfEye">
              <ellipse cx="9" cy="8" rx="4.4" ry="2.5" fill="#ff9fc8" fill-opacity=".35"/>
              <circle r="5.3" fill="#fff" fill-opacity=".92" stroke="#9db7ee" stroke-width=".8"/>
              <circle r="3.9" fill="#6f82e0"/>
              <circle r="2.4" fill="#14284f"/>
              <circle cx="1.1" cy="-1.3" r="1.2" fill="#fff"/>
              <circle cx="-1" cy="1.2" r=".6" fill="#fff" fill-opacity=".9"/>
            </g>
            <text id="rfText" x="128" y="41" text-anchor="middle" dominant-baseline="middle">Coupon Lucky Spin</text>
          </svg>
        </button>
      </div>

      <!-- Social / Campus Communities -->
      <div class="sidebar-social-links">
        <a href="https://instagram.com" target="_blank" title="Instagram"><i class="fa fa-instagram w3-hover-opacity"></i></a>
        <a href="https://discord.com" target="_blank" title="Campus Discord"><i class="fa fa-comments w3-hover-opacity"></i></a>
        <a href="https://facebook.com" target="_blank" title="Facebook"><i class="fa fa-facebook-official w3-hover-opacity"></i></a>
        <a href="https://twitter.com" target="_blank" title="Twitter"><i class="fa fa-twitter w3-hover-opacity"></i></a>
      </div>
    </div>
  </nav>

  <!-- Mobile Overlay Background (Preserved from Nature Template) -->
  <div class="w3-overlay w3-hide-large w3-animate-opacity" onclick="w3_close()" style="cursor:pointer" title="Close menu" id="myOverlay"></div>

  <!-- =====================================================================
       MAIN CONTENT CONTAINER (Margin-left: 300px for Desktop Sidebar)
       ===================================================================== -->
  <main class="w3-main" style="margin-left:300px" id="home">

    <!-- Floating toolbar capsule (Desktop, top-right): cart + member -->
    <div class="toolbar-capsule toolbar-float" role="toolbar" aria-label="Cart and member center">
      <button type="button" class="cart-trigger cart-trigger-float" title="Open cart" aria-label="Open cart">
        <i class="fa fa-shopping-cart"></i><span class="cart-count" hidden>0</span>
      </button>
      <span class="toolbar-divider" aria-hidden="true"></span>
      <button type="button" class="member-trigger member-trigger-float" title="Member Center" aria-label="Open member center">
        <i class="fa fa-user"></i><span class="order-badge" hidden>0</span>
      </button>
    </div>

    <!-- Mobile Top Header Bar with Hamburger Button -->
    <header class="w3-container w3-hide-large w3-white w3-padding-16" style="border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:2">
      <button class="w3-button w3-white w3-xlarge" onclick="w3_open()" title="Open Navigation Drawer" style="padding:4px 10px;border-radius:8px">
        <i class="fa fa-bars" style="color:var(--color-ocean-blue)"></i>
      </button>
      <span style="font-weight:800;font-size:17px;color:var(--color-ocean-dark);letter-spacing:0.5px">
        SEABED<span style="color:var(--color-ocean-cyan)"></span> CAFE
      </span>
      <div class="toolbar-capsule" role="toolbar" aria-label="Cart and member center">
        <button type="button" class="cart-trigger cart-trigger-header" title="Open cart" aria-label="Open cart">
          <i class="fa fa-shopping-cart"></i><span class="cart-count" hidden>0</span>
        </button>
        <span class="toolbar-divider" aria-hidden="true"></span>
        <button type="button" class="member-trigger member-trigger-header" title="Member Center" aria-label="Open member center">
          <i class="fa fa-user"></i><span class="order-badge" hidden>0</span>
        </button>
      </div>
    </header>

    <!-- =====================================================================
         [MEMBER A] HERO / MAIN VISUAL SECTION (Ocean Theme & Virtual Concept)
         ===================================================================== -->
    <section class="ocean-hero">
      <div class="ocean-hero-banner">
        <img class="seabed-hero-image" src="images/seabed-hero.jpg" width="1672" height="941"
             alt="Sunlit underwater cafe surrounded by colorful coral and sea life" fetchpriority="high">
        <h1><span class="hero-name">Seabed Cafe,</span><span class="hero-slogan">Your ESCAPE in a sea of blue</span></h1>
        <svg class="hero-wave" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 20 150 38" preserveAspectRatio="none" shape-rendering="auto" aria-hidden="true">
          <defs>
            <path id="gentle-wave-bottom" d="M-160 50c30 0 58-26 88-26s 58 26 88 26 58-26 88-26 58 26 88 26 v44h-352z" />
          </defs>
          <g class="wave-parallax wave-parallax-bottom">
            <use href="#gentle-wave-bottom" xlink:href="#gentle-wave-bottom" x="48" y="0" class="wave-layer wave-layer-1" />
            <use href="#gentle-wave-bottom" xlink:href="#gentle-wave-bottom" x="48" y="3" class="wave-layer wave-layer-2" />
            <use href="#gentle-wave-bottom" xlink:href="#gentle-wave-bottom" x="48" y="5" class="wave-layer wave-layer-3" />
            <use href="#gentle-wave-bottom" xlink:href="#gentle-wave-bottom" x="48" y="7" class="wave-layer wave-layer-4" />
          </g>
        </svg>
      </div>
      <div class="hero-copy">
        <p class="hero-subtitle">
          Welcome to Seabed Cafe, your little corner of the ocean online. Browse our menu of cakes, refreshing drinks, and shaved ice. Order online and we’ll deliver your treats right to your dorm.
        </p>
      </div>
    </section>

    <!-- Main Container for Menu Section -->
    <div class="w3-container" id="menu-section" style="padding:0 24px">

      <!-- Section Title & Intro -->
      <div style="margin-bottom:20px">
        <h2 style="font-weight:800;margin:0 0 6px 0;font-size:24px">Our Menu</h2>
        <p style="color:var(--color-text-muted);margin:0;font-size:14px">
          Click any photo to enlarge. All dishes prepared fresh per order in our virtual culinary station.
        </p>
      </div>

      <!-- ===================================================================
           [MEMBER C] CATEGORY FILTER BUTTONS SECTION
           =================================================================== -->
      <div class="filter-wrapper">
        <span class="filter-label"><i class="fa fa-filter"></i> Filter:</span>
        <button class="filter-btn active" data-filter="all">All Items (10)</button>
        <button class="filter-btn" data-filter="cake"><i class="fa fa-birthday-cake"></i> Cake</button>
        <button class="filter-btn" data-filter="drink"><i class="fa fa-glass"></i> Drink</button>
        <button class="filter-btn" data-filter="shaved-ice"><i class="fa fa-snowflake-o"></i> Shaved Ice</button>
      </div>

      <!-- ===================================================================
           [MEMBER B & C] FOOD BLOG POSTS GRID (10 Items, Max 6 per page)
           =================================================================== -->
      <div class="food-grid" id="foodGrid">

        <!-- Food Item 1 -->
        <article class="food-card" data-category="cake">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/cake1.jpg" alt="Midnight Tide Chocolate Cake">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Cake</div>
              <h3 class="food-title">Midnight Tide Chocolate Cake</h3>
              <p class="food-desc">
                A rich chocolate cake draped in soft cream, dusted with cocoa, and finished with a sprig of rosemary.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$180</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 2 -->
        <article class="food-card" data-category="cake">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/cake2.jpg" alt="Berry Tide Basque Cheesecake">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Cake</div>
              <h3 class="food-title">Berry Tide Basque Cheesecake</h3>
              <p class="food-desc">
                Creamy Basque cheesecake topped with a tangy berry sauce and a spoonful of cream. The bright berry flavor balances the richness of the cheesecake.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$150</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 3 -->
        <article class="food-card" data-category="cake">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/cake3.jpg" alt="Silky Classic Basque Cheesecake">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Cake</div>
              <h3 class="food-title">Silky Classic Basque Cheesecake</h3>
              <p class="food-desc">
                A smooth, creamy Basque cheesecake with a crumbly base and a delicate swirl of cream.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$130</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 4 -->
        <article class="food-card" data-category="cake">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/cake4.jpg" alt="Midnight Pecan Brownie">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Cake</div>
              <h3 class="food-title">Midnight Pecan Brownie</h3>
              <p class="food-desc">
                A fudgy chocolate brownie topped with pecans for a buttery crunch.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$130</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 5 -->
        <article class="food-card" data-category="cake">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/cake5.jpg" alt="Lemon Cloud Meringue Tart">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Cake</div>
              <h3 class="food-title">Lemon Cloud Meringue Tart</h3>
              <p class="food-desc">
                Bright, tangy lemon filling in a crisp golden shell, topped with lightly toasted meringue and a sprinkle of citrus zest.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$140</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 6 -->
        <article class="food-card" data-category="cake">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/cake6-2.jpg" alt="Golden Tide Green Grape Mousse Cake">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Cake</div>
              <h3 class="food-title">Golden Tide Green Grape Mousse Cake</h3>
              <p class="food-desc">
                Juicy green grapes bring a fresh, fruity sweetness to silky cream mousse. 
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$130</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 7 -->
        <article class="food-card" data-category="drink">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/drink1.jpg" alt="Jade Lagoon Iced Matcha Latte">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Drink</div>
              <h3 class="food-title">Jade Lagoon Iced Matcha Latte</h3>
              <p class="food-desc">
                Earthy matcha meets smooth milk over ice, with a gentle bitterness that lingers after each sip.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$110</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 8 -->
        <article class="food-card" data-category="drink">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/drink2.jpg" alt="Sunset Orange Fizz">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Drink</div>
              <h3 class="food-title">Sunset Orange Fizz</h3>
              <p class="food-desc">
                A sparkling orange cooler served over ice with citrus slices and a fragrant sprig of rosemary.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$120</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 9 -->
        <article class="food-card" data-category="drink">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/drink3.jpg" alt="Strawberry Swirl Milk">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Drink</div>
              <h3 class="food-title">Strawberry Swirl Milk</h3>
              <p class="food-desc">
                A ruby-red strawberry layer beneath creamy milk. Give it a stir and watch it turn pink.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$140</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

        <!-- Food Item 10 -->
        <article class="food-card" data-category="shaved-ice">
          <div class="food-card-img-wrap" title="Click to enlarge photo">
            <img src="images/ice1.jpg" alt="Emerald Grape Snow Ice">
            <span class="img-zoom-hint"><i class="fa fa-search-plus"></i> Enlarge</span>
          </div>
          <div class="food-card-body">
            <div class="food-card-details">
              <div class="food-category-tag">Shaved Ice</div>
              <h3 class="food-title">Emerald Grape Snow Ice</h3>
              <p class="food-desc">
                Fluffy shaved ice piled with juicy green grapes, whipped cream, blueberries, and crisp almond flakes.
              </p>
            </div>
            <div class="food-footer">
              <div class="food-price">NT$220</div>
              <div class="cart-controls">
                <button class="btn-cart-remove" type="button" title="Remove one from cart" aria-label="Remove one from cart" disabled>
                  <i class="fa fa-minus"></i>
                </button>
                <span class="cart-qty" aria-live="polite">0</span>
                <button class="btn-ocean-primary btn-cart-add" type="button" title="Add to cart" aria-label="Add to cart">
                  <i class="fa fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </article>

      </div><!-- End food-grid -->

      <!-- ===================================================================
           [MEMBER C] PAGE NAVIGATION BUTTONS SECTION
           =================================================================== -->
      <nav class="ocean-pagination" id="paginationNav" aria-label="Food Menu Pages">
        <!-- Generated dynamically by js/main.js to support 10 items / max 6 per page -->
      </nav>

    </div><!-- End Menu Container -->

    <!-- =====================================================================
         CATCH-A-FISH GAME: "Can't decide what to eat?" (below the menu)
         Each of the 10 fish is secretly one dish from the menu above.
         ===================================================================== -->
    <section class="fish-game" id="fish-game" aria-labelledby="fish-game-title">
      <div class="fish-game-head">
        <h2 id="fish-game-title"><i class="fa fa-anchor"></i> Can't Decide? Catch a Fish!</h2>
        <p>
          Ten fish are swimming around the reef, and each one is hiding a dish from our menu.
          Tap a fish to catch it and find out what you're eating today.
        </p>
      </div>

      <div class="fish-tank" id="fishTank" role="group" aria-label="Fish tank. Each fish is a button that reveals a random menu item.">
        <div class="fish-reef" aria-hidden="true"></div>
        <div class="fish-surface" aria-hidden="true"></div>
        <div class="fish-bubbles" aria-hidden="true">
          <span style="left:6%;width:10px;height:10px;animation-duration:11s;animation-delay:0s"></span>
          <span style="left:17%;width:16px;height:16px;animation-duration:15s;animation-delay:3s"></span>
          <span style="left:31%;width:8px;height:8px;animation-duration:10s;animation-delay:6s"></span>
          <span style="left:46%;width:14px;height:14px;animation-duration:14s;animation-delay:1.5s"></span>
          <span style="left:58%;width:9px;height:9px;animation-duration:12s;animation-delay:8s"></span>
          <span style="left:72%;width:18px;height:18px;animation-duration:17s;animation-delay:4s"></span>
          <span style="left:84%;width:11px;height:11px;animation-duration:13s;animation-delay:9s"></span>
          <span style="left:93%;width:7px;height:7px;animation-duration:10s;animation-delay:2s"></span>
        </div>

        <div class="fish-floor" aria-hidden="true">
          <svg class="fish-weed w1" viewBox="0 0 40 110"><path d="M20 110 C6 90 34 76 20 56 C8 40 30 26 20 4" fill="none" stroke="#2a9d8f" stroke-width="7" stroke-linecap="round"/></svg>
          <svg class="fish-weed w2" viewBox="0 0 40 110"><path d="M20 110 C34 88 8 72 22 52 C32 38 12 24 20 6" fill="none" stroke="#3bb39f" stroke-width="6" stroke-linecap="round"/></svg>
          <svg class="fish-weed w3" viewBox="0 0 40 110"><path d="M20 110 C8 92 32 74 18 54 C8 38 28 24 20 8" fill="none" stroke="#2a9d8f" stroke-width="7" stroke-linecap="round"/></svg>
          <svg class="fish-weed w4" viewBox="0 0 40 110"><path d="M20 110 C32 90 10 74 22 54 C30 40 14 26 20 6" fill="none" stroke="#52c7a8" stroke-width="6" stroke-linecap="round"/></svg>
          <svg class="fish-weed w5" viewBox="0 0 40 110"><path d="M20 110 C6 92 32 76 20 56 C10 40 28 26 20 8" fill="none" stroke="#2a9d8f" stroke-width="7" stroke-linecap="round"/></svg>
          <svg class="fish-coral c1" viewBox="0 0 60 70"><path d="M30 70 V40 M30 52 L14 36 V22 M30 46 L46 30 V14 M14 36 L6 28 M46 30 L54 22" fill="none" stroke="#ff7a9c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <svg class="fish-coral c2" viewBox="0 0 60 50"><path d="M30 50 C8 46 2 20 12 8 C20 16 24 12 30 2 C36 12 42 16 48 8 C58 20 52 46 30 50Z" fill="#ff9f6b"/><path d="M30 50 V14 M30 44 L16 20 M30 44 L44 20" stroke="#e06b3c" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
          <svg class="fish-star" viewBox="0 0 40 40"><path d="M20 3 L25 15 L38 16 L28 24 L32 37 L20 30 L8 37 L12 24 L2 16 L15 15Z" fill="#ffb347" stroke="#f08a24" stroke-width="2" stroke-linejoin="round"/></svg>
          <svg class="fish-sand" viewBox="0 0 1200 80" preserveAspectRatio="none">
            <path d="M0 30 Q150 6 300 28 T600 26 T900 30 T1200 22 V80 H0Z" fill="#e8d3a0"/>
            <path d="M0 50 Q200 32 400 50 T800 48 T1200 46 V80 H0Z" fill="#d9bd85" opacity=".75"/>
          </svg>
        </div>

        <!-- Fish buttons are generated by js/main.js -->
        <div class="fish-layer" id="fishLayer"></div>
      </div>

      <p class="fish-game-hint"><i class="fa fa-hand-pointer-o"></i> 10 fish &bull; 10 dishes &bull; 1 lucky catch</p>
    </section>

    <!-- =====================================================================
         [MEMBER A & D] SECTION: ABOUT US
         ===================================================================== -->
    <section class="about-ocean" id="about-us" aria-labelledby="about-title">
      <svg class="about-wave" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 150 36" preserveAspectRatio="none" shape-rendering="auto" aria-hidden="true">
        <defs>
          <path id="gentle-wave-top" d="M-160 4c30 0 58 26 88 26s 58-26 88-26 58 26 88 26 58-26 88-26 v-44h-352z" />
        </defs>
        <g class="wave-parallax wave-parallax-top">
          <use href="#gentle-wave-top" xlink:href="#gentle-wave-top" x="48" y="0" class="wave-layer wave-layer-1" />
          <use href="#gentle-wave-top" xlink:href="#gentle-wave-top" x="48" y="-2" class="wave-layer wave-layer-2" />
          <use href="#gentle-wave-top" xlink:href="#gentle-wave-top" x="48" y="-4" class="wave-layer wave-layer-3" />
          <use href="#gentle-wave-top" xlink:href="#gentle-wave-top" x="48" y="-6" class="wave-layer wave-layer-4" />
        </g>
      </svg>
      <div class="about-copy">
        <svg class="about-shell" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 41C18 38 7 31 6 23c-1-5 2-8 6-8-1-5 4-8 8-6 2-5 7-5 9 0 4-2 9 1 8 6 4 0 7 3 6 8-1 8-12 15-19 18ZM12 15l12 26M20 9l4 32m5-32-5 32m13-26L24 41" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <h2 id="about-title">About Us</h2>
        <p class="about-lead">Where the ocean meets sweetness,<br> a little happiness is delivered right to your doorstep.</p>
        <p>Inspired by the beauty and tranquility of the underwater world,<br> Seabed Cafe brings you a delightful selection of delicious cakes, refreshing drinks, and icy treats. We believe that even the busiest days deserve a little sweetness.</p>
        <p>Designed with students in mind, we deliver your favorite treats straight to your dorm, <br>bringing comfort and joy to your busy days.</p>
        <p>Whether you're studying late, taking a break, or simply craving something sweet,<br> we're here to brighten your day.</p>
      </div>
    </section>

    <!-- =====================================================================
         [MEMBER A] FOOTER SECTION
         ===================================================================== -->
    <footer class="aqua-footer">
      <div style="max-width:1100px;margin:0 auto">
        <div class="w3-row-padding">
          <div class="w3-half w3-margin-bottom">
            <h3 style="color:#ffffff;font-weight:800;font-size:18px;margin-top:0">
              Seabed Cafe
            </h3>
            <p style="font-size:13px;line-height:1.7;color:#94a3b8;max-width:440px">
              Welcome to Seabed Cafe, your little corner of the ocean online. Browse our menu of cakes, refreshing drinks, and shaved ice. Order online and we’ll deliver your treats right to your dorm.
            </p>
          </div>
          <div class="w3-quarter w3-margin-bottom">
            <h4 style="color:#ffffff;font-size:15px;font-weight:700">Quick Links</h4>
            <ul style="list-style:none;padding:0;font-size:13px;line-height:2.2;margin:0">
              <li><a href="#menu-section">Our Menu</a></li>
              <li><a href="#fish-game">Can't Decide? Catch a Fish!</a></li>
              <li><a href="#about-us">About Us</a></li>
            </ul>
          </div>
          <div class="w3-quarter w3-margin-bottom">
            <h4 style="color:#ffffff;font-size:15px;font-weight:700">Open Hours</h4>
            <p style="font-size:13px;color:#94a3b8;line-height:1.8;margin:0">
              Monday - Sunday<br>
              <strong>11:00 AM – 02:00 AM</strong><br>
              Direct Dorm Courier Hotline:<br>
              <span style="color:var(--color-ocean-light)">(07) 59844956</span>
            </p>
          </div>
        </div>

        <div class="footer-copyright">
          &copy; 2026 Seabed Cafe.<br>Virtual Dining Made for College Students.
        </div>

        <div style="border-top:1px solid rgba(255,255,255,0.1);padding-top:20px;margin-top:20px;text-align:center;font-size:12px;color:#94a3b8">
          Web Programming Team Project Phase I &bull; Seabed Cafe &bull;
          Powered by <a href="https://www.w3schools.com/w3css/default.asp" target="_blank" rel="noopener">w3.css</a>
        </div>
      </div>
    </footer>

  </main>

  <!-- =====================================================================
       OCEAN LUCKY SPIN POPUP (opened from the left sidebar button)
       ===================================================================== -->
  <div id="slotModal" class="cart-modal" role="dialog" aria-modal="true" aria-labelledby="slotModalTitle">
    <div class="cart-panel slot-modal-panel">
      <div class="cart-panel-head">
        <h2 id="slotModalTitle"><i class="fa fa-ticket"></i> Coupon Lucky Spin</h2>
        <button type="button" class="cart-close" id="closeSlotBtn" aria-label="Close lucky spin">&times;</button>
      </div>
      <div class="slot-modal-body">
        <div class="slot-machine large-slot" id="slotMachine">
          <svg class="slot-wave" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 Q25 0 50 12 T100 12 T150 12 T200 12 T250 12 T300 12 T350 12 T400 12 V24 H0Z" fill="rgba(72,202,228,0.28)"/></svg>
          <span class="slot-bubble b1"></span><span class="slot-bubble b2"></span><span class="slot-bubble b3"></span>
          <div class="slot-title"><i class="fa fa-anchor"></i> Coupon Lucky Spin</div>
          <div class="slot-sub">Match 3 sea treasures to win a coupon! Not every spin wins &mdash; luck is on the tide.</div>
          <div class="slot-body">
            <div class="slot-window" id="slotWindowContainer"></div>
            <button type="button" class="slot-lever" data-spin aria-label="Pull the lever"><span class="slot-lever-rod"></span><span class="slot-lever-ball"></span></button>
          </div>
          <div class="slot-msg" id="slotMsg" aria-live="polite">Pull the lever or tap the ribbonfish!</div>
          <div class="slot-foot">
            <button type="button" class="ribbonfish-button slot-spin-btn" id="slotSpinBtn" data-spin aria-label="Spin for a coupon">
              <svg class="ribbonfish-art" viewBox="0 0 300 74" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id="silver-spin" x2="0%" y2="100%">
                    <stop stop-color="#8cb3d0"/>
                    <stop offset=".40" stop-color="#f1faff"/>
                    <stop offset=".72" stop-color="#d3e9f8"/>
                    <stop offset="1" stop-color="#81a9c6"/>
                  </linearGradient>
                </defs>
                <path d="M27 24C70 8 147 12 211 24c35 6 60 10 82 8-22 12-50 11-84 5C147 25 80 25 27 24Z" fill="#8bbada" stroke="#2a5777" stroke-width="2"/>
                <path d="M6 42l13-12C49 12 123 17 177 27c48 9 88 13 116 5-27 18-71 22-116 22C122 55 66 68 34 60L9 53l14-4-17-3Z" fill="url(#silver-spin)" stroke="#244d68" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 55c44 7 92-4 136-6 46-1 79-6 99-12" fill="none" stroke="#6a9dbd" stroke-width="2"/>
                <path class="ribbonfish-fin" d="M37 44l21.6 18-18-4.8Z" fill="#86aac6" stroke="#4b7899"/>
                <circle cx="29" cy="38" r="6" fill="#173750" stroke="#fff" stroke-width="2"/>
                <text x="121" y="41" text-anchor="middle" dominant-baseline="middle">SPIN</text>
              </svg>
            </button>
            <span class="slot-left" id="slotSpinsLeft"></span>
          </div>
          <div class="slot-paytable" id="slotPaytableContainer"></div>
        </div>
        <div class="slot-modal-actions">
          <button type="button" class="btn-ocean-outline" id="slotViewCouponsBtn"><i class="fa fa-ticket"></i> View My Coupons</button>
        </div>
      </div>
    </div>
  </div>

  <!-- =====================================================================
       CATCH-A-FISH RESULT POPUP
       ===================================================================== -->
  <div id="fishModal" class="cart-modal" role="dialog" aria-modal="true" aria-labelledby="fishModalTitle">
    <div class="cart-panel fish-result-panel">
      <div class="cart-panel-head">
        <h2 id="fishModalTitle"><i class="fa fa-anchor"></i> You caught a fish!</h2>
        <button type="button" class="cart-close" id="closeFishBtn" aria-label="Close result">&times;</button>
      </div>
      <div id="fishResultBody"></div>
    </div>
  </div>

  <!-- Member Center Modal -->
  <div id="memberModal" class="cart-modal" role="dialog" aria-modal="true" aria-labelledby="memberTitle">
    <div class="cart-panel member-panel">
      <div class="cart-panel-head">
        <h2 id="memberTitle"><i class="fa fa-user"></i> Member Center</h2>
        <button type="button" class="cart-close" id="closeMemberBtn" aria-label="Close member center">&times;</button>
      </div>
      <div class="member-hero" id="memberHero"></div>
      <div class="member-tabs" role="tablist">
        <button type="button" class="member-tab active" data-tab="profile" role="tab"><i class="fa fa-id-card-o"></i> Profile</button>
        <button type="button" class="member-tab" data-tab="orders" role="tab"><i class="fa fa-truck"></i> Orders</button>
        <button type="button" class="member-tab" data-tab="coupons" role="tab"><i class="fa fa-ticket"></i> Coupons</button>
      </div>
      <div class="cart-panel-body member-body" id="memberBody"></div>
    </div>
  </div>

  <!-- Shopping Cart Modal -->
  <div id="cartModal" class="cart-modal" role="dialog" aria-modal="true" aria-labelledby="cartTitle">
    <div class="cart-panel">
      <div class="cart-panel-head">
        <h2 id="cartTitle"><i class="fa fa-shopping-cart"></i> Your Cart</h2>
        <button type="button" class="cart-close" id="closeCartBtn" aria-label="Close cart">&times;</button>
      </div>
      <div class="cart-panel-body" id="cartBody"></div>
      <div class="cart-panel-foot" id="cartFoot">
        <div class="cart-guest-row" id="cartGuestRow" hidden>
          <div class="cart-guest-note"><i class="fa fa-user-o"></i> Ordering as a guest &mdash; no account needed. Just tell us how to reach you.</div>
          <div class="cart-guest-fields">
            <label for="guestName">Name
              <input id="guestName" type="text" maxlength="40" autocomplete="name" placeholder="Your name">
            </label>
            <label for="guestPhone">Phone
              <input id="guestPhone" type="tel" maxlength="20" autocomplete="tel" placeholder="0912-345-678">
            </label>
          </div>
          <small class="cart-address-error" id="guestError" hidden>Please enter your name and a valid phone number so the courier can reach you.</small>
        </div>
        <div class="cart-address-row">
          <label for="cartAddressSelect"><i class="fa fa-map-marker"></i> Delivery Dorm Address</label>
          <select id="cartAddressSelect">
            <option value="" selected disabled>Select your dorm...</option>
            <optgroup label="Wuling Dormitory">
              <option value="Wuling Dormitory One">Wuling Dormitory One</option>
              <option value="Wuling Dormitory Two">Wuling Dormitory Two</option>
              <option value="Wuling Dormitory Three">Wuling Dormitory Three</option>
              <option value="Wuling Dormitory Four">Wuling Dormitory Four</option>
            </optgroup>
            <optgroup label="Tsui-heng Dormitory">
              <option value="Tsui-heng Dormitory A">Tsui-heng Dormitory A</option>
              <option value="Tsui-heng Dormitory B">Tsui-heng Dormitory B</option>
              <option value="Tsui-heng Dormitory C">Tsui-heng Dormitory C</option>
              <option value="Tsui-heng Dormitory D">Tsui-heng Dormitory D</option>
              <option value="Tsui-heng Dormitory E">Tsui-heng Dormitory E</option>
              <option value="Tsui-heng Dormitory F">Tsui-heng Dormitory F</option>
              <option value="Tsui-heng Dormitory G">Tsui-heng Dormitory G</option>
              <option value="Tsui-heng Dormitory H">Tsui-heng Dormitory H</option>
              <option value="Tsui-heng Dormitory L">Tsui-heng Dormitory L</option>
            </optgroup>
            <optgroup label="International Village">
              <option value="International Village">International Village</option>
            </optgroup>
          </select>
          <small class="cart-address-error" id="cartAddressError" hidden>Please select your dorm for delivery.</small>
          <label class="cart-address-save"><input type="checkbox" id="cartAddressSave"> Save as my default address</label>
        </div>
        <div class="cart-payment-row">
          <label for="cartPaymentSelect"><i class="fa fa-credit-card"></i> Payment Method</label>
          <select id="cartPaymentSelect">
            <option value="" selected disabled>Select payment method...</option>
            <option value="cash">Cash (pay on delivery)</option>
            <option value="card">Credit Card</option>
          </select>
          <small class="cart-address-error" id="cartPaymentError" hidden>Please select a payment method.</small>
          <div class="card-fields" id="cardFields" hidden>
            <label for="cardNumber">Card Number
              <input id="cardNumber" type="text" inputmode="numeric" autocomplete="off" maxlength="19" placeholder="1234 5678 9012 3456">
            </label>
            <div class="card-fields-row">
              <label for="cardExpiry">Expiry Date
                <input id="cardExpiry" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="MM/YY">
              </label>
              <label for="cardCvv">Security Code
                <input id="cardCvv" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="CVV">
              </label>
            </div>
            <small class="cart-address-error" id="cardError" hidden></small>
            <small class="card-demo-note"><i class="fa fa-lock"></i> Demo only &mdash; card details are not stored or sent anywhere.</small>
          </div>
        </div>
        <div class="cart-coupon-row">
          <label for="cartCouponSelect"><i class="fa fa-ticket"></i> Coupon</label>
          <select id="cartCouponSelect"></select>
        </div>
        <div class="cart-line"><span>Subtotal</span><span id="cartSubtotal">NT$0</span></div>
        <div class="cart-line cart-discount" id="cartDiscountLine" hidden><span>Coupon Discount</span><span id="cartDiscount">-NT$0</span></div>
        <div class="cart-total"><span>Total</span><strong id="cartTotal">NT$0</strong></div>
        <div class="cart-actions">
          <button type="button" class="btn-ocean-outline" id="cartContinueBtn">Continue Browsing</button>
          <button type="button" class="btn-coral-cta" id="cartConfirmBtn"><i class="fa fa-check"></i> Confirm Order</button>
        </div>
      </div>
    </div>
  </div>

  <!-- =====================================================================
       [MEMBER B & C] LIGHTBOX MODAL FOR FOOD IMAGE ENLARGEMENT
       ===================================================================== -->
  <div id="aquaImageModal" class="aqua-modal" role="dialog" aria-modal="true" aria-label="Enlarged Food Preview">
    <span class="aqua-modal-close" id="closeModalBtn" title="Close Modal">&times;</span>
    <img class="aqua-modal-content" id="modalImg" alt="Enlarged Food Photo">
    <div class="aqua-modal-caption" id="modalCaption"></div>
  </div>

  <!-- Main JavaScript Logic -->
  <script src="js/main.js"></script>
</body>
</html>
