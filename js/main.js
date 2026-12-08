/**
 * AquaBites Campus Diner - Main JavaScript
 * Team Project Phase I
 * Assigned to: Member C (Interactivity, Filter & Pagination) & Member A (Integration)
 */

document.addEventListener("DOMContentLoaded", function () {
  // Initialize state
  let currentCategory = "all";
  let currentPage = 1;
  const itemsPerPage = 6;

  // DOM Elements
  const foodCards = Array.from(document.querySelectorAll(".food-card"));
  const filterBtns = document.querySelectorAll(".filter-btn");
  const paginationContainer = document.getElementById("paginationNav");
  const modal = document.getElementById("aquaImageModal");
  const modalImg = document.getElementById("modalImg");
  const modalCaption = document.getElementById("modalCaption");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const slotModal = document.getElementById("slotModal");

  // -------------------------------------------------------------------------
  // 1. Sidebar Control (Desktop & Mobile W3.CSS functionality)
  // -------------------------------------------------------------------------
  window.w3_open = function () {
    const sidebar = document.getElementById("mySidebar");
    const overlay = document.getElementById("myOverlay");
    if (sidebar) sidebar.style.display = "block";
    if (overlay) overlay.style.display = "block";
  };

  window.w3_close = function () {
    const sidebar = document.getElementById("mySidebar");
    const overlay = document.getElementById("myOverlay");
    if (sidebar) sidebar.style.display = "none";
    if (overlay) overlay.style.display = "none";
  };

  // -------------------------------------------------------------------------
  // 2. Lightbox Modal - Enlarge Food Photos on Demand (PDF Requirement)
  // -------------------------------------------------------------------------
  foodCards.forEach(card => {
    const imgWrap = card.querySelector(".food-card-img-wrap");
    if (imgWrap) {
      imgWrap.addEventListener("click", function () {
        const img = imgWrap.querySelector("img");
        const title = card.querySelector(".food-title")?.innerText || "Food Item";
        const category = card.querySelector(".food-category-tag")?.innerText || "";
        if (img && modal && modalImg) {
          modal.style.display = "block";
          modalImg.src = img.src;
          modalImg.alt = title;
          modalCaption.innerHTML = `<strong>${title}</strong> &bull; <span style="color:#48cae4">${category}</span>`;
        }
      });
    }
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }

  // -------------------------------------------------------------------------
  // 3. Category Filter & Pagination Logic (PDF Requirement: Max 6 per page)
  // -------------------------------------------------------------------------
  function updateFoodDisplay() {
    // Step 1: Filter cards by selected category
    const matchedCards = foodCards.filter(card => {
      const category = card.getAttribute("data-category");
      if (currentCategory === "all") return true;
      return category === currentCategory;
    });

    const totalPages = Math.ceil(matchedCards.length / itemsPerPage) || 1;
    if (currentPage > totalPages) {
      currentPage = 1;
    }

    // Step 2: Show/Hide based on page and filter
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    foodCards.forEach(card => {
      card.style.display = "none";
    });

    matchedCards.slice(startIndex, endIndex).forEach(card => {
      card.style.display = "";
    });

    // Step 3: Render Pagination Buttons
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    if (!paginationContainer) return;
    paginationContainer.innerHTML = "";

    // Prev Button
    const prevBtn = document.createElement("button");
    prevBtn.innerHTML = "&laquo;";
    prevBtn.title = "Previous Page";
    prevBtn.disabled = (currentPage === 1);
    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        updateFoodDisplay();
        scrollToMenu();
      }
    });
    paginationContainer.appendChild(prevBtn);

    // Number Buttons
    for (let i = 1; i <= totalPages; i++) {
      const pageBtn = document.createElement("button");
      pageBtn.innerText = i;
      if (i === currentPage) {
        pageBtn.classList.add("active");
      }
      pageBtn.addEventListener("click", () => {
        currentPage = i;
        updateFoodDisplay();
        scrollToMenu();
      });
      paginationContainer.appendChild(pageBtn);
    }

    // Next Button
    const nextBtn = document.createElement("button");
    nextBtn.innerHTML = "&raquo;";
    nextBtn.title = "Next Page";
    nextBtn.disabled = (currentPage === totalPages);
    nextBtn.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        updateFoodDisplay();
        scrollToMenu();
      }
    });
    paginationContainer.appendChild(nextBtn);
  }

  function scrollToMenu() {
    const menuEl = document.getElementById("menu-section");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Filter button click events
  filterBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      filterBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      currentCategory = this.getAttribute("data-filter") || "all";
      currentPage = 1;
      updateFoodDisplay();
    });
  });

  // -------------------------------------------------------------------------
  // 4. Shopping Cart (add / remove per item, cart modal, confirm order)
  // -------------------------------------------------------------------------
  const cartModal = document.getElementById("cartModal");
  const cartBody = document.getElementById("cartBody");
  const cartFoot = document.getElementById("cartFoot");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartDiscountEl = document.getElementById("cartDiscount");
  const cartDiscountLine = document.getElementById("cartDiscountLine");
  const couponSelect = document.getElementById("cartCouponSelect");
  const addressInput = document.getElementById("cartAddressSelect");
  const addressError = document.getElementById("cartAddressError");
  const addressSave = document.getElementById("cartAddressSave");
  const guestRow = document.getElementById("cartGuestRow");
  const guestNameInput = document.getElementById("guestName");
  const guestPhoneInput = document.getElementById("guestPhone");
  const guestError = document.getElementById("guestError");
  const paymentSelect = document.getElementById("cartPaymentSelect");
  const paymentError = document.getElementById("cartPaymentError");
  const cardFields = document.getElementById("cardFields");
  const cardNumberInput = document.getElementById("cardNumber");
  const cardExpiryInput = document.getElementById("cardExpiry");
  const cardCvvInput = document.getElementById("cardCvv");
  const cardError = document.getElementById("cardError");
  const confirmBtn = document.getElementById("cartConfirmBtn");
  const continueBtn = document.getElementById("cartContinueBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartTriggers = document.querySelectorAll(".cart-trigger");
  const cartCounts = document.querySelectorAll(".cart-count");

  // Build a product list from the food cards
  const products = foodCards.map((card, index) => {
    const priceText = card.querySelector(".food-price")?.childNodes[0]?.textContent || "0";
    return {
      id: index,
      card: card,
      title: card.querySelector(".food-title")?.innerText.trim() || "Food Item",
      price: parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0,
      img: card.querySelector(".food-card-img-wrap img")?.getAttribute("src") || ""
    };
  });

  const cart = new Map(); // product id -> quantity
  let lastOrder = null;   
  let selectedCoupon = ""; 

  function money(n, currency = "TWD") {
    if (currency === "legacy") return "$" + n.toFixed(2);
    return "NT$" + n.toLocaleString("en-TW", { maximumFractionDigits: 2 });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
    ));
  }

  function cartItemCount() {
    let n = 0;
    cart.forEach(q => { n += q; });
    return n;
  }

  function cartTotal() {
    let total = 0;
    cart.forEach((q, id) => { total += q * products[id].price; });
    return total;
  }

  function couponEligible(c, subtotal) {
    return subtotal >= c.min;
  }

  function couponNote(c, subtotal) {
    if (couponEligible(c, subtotal)) return "";
    if (c.short.indexOf("(min") !== -1) return "";
    return ` (min ${money(c.min)})`;
  }

  function couponDiscount(coupon, subtotal) {
    if (!coupon) return 0;
    const raw = coupon.type === "percent" ? subtotal * coupon.value / 100 : coupon.value;
    return Math.round(Math.min(raw, subtotal) * 100) / 100;
  }

  function payableTotal(subtotal, discount) {
    return Math.ceil(Math.max(0, Math.round(subtotal * 100) - Math.round(discount * 100)) / 100);
  }

  function addToCart(id) {
    cart.set(id, (cart.get(id) || 0) + 1);
    refreshCart();

    if (event) {
      const rect = event.currentTarget.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 2;
      for (let i = 0; i < 5; i++) {
        const bubble = document.createElement("span");
        bubble.className = "cart-bubble-particle";
        bubble.style.left = originX + "px";
        bubble.style.top = originY + "px";
        const angle = (i / 5) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const distance = 40 + Math.random() * 40;
        bubble.style.setProperty("--bx", Math.cos(angle) * distance + "px");
        bubble.style.setProperty("--by", (Math.sin(angle) * distance - 35) + "px");
        document.body.appendChild(bubble);
        setTimeout(() => bubble.remove(), 800);
      }
    }
  }


  function removeOne(id) {
    const q = cart.get(id) || 0;
    if (q <= 1) cart.delete(id);
    else cart.set(id, q - 1);
    refreshCart();
  }

  function removeAll(id) {
    cart.delete(id);
    refreshCart();
  }

  function refreshCart() {
    const count = cartItemCount();

    cartCounts.forEach(el => {
      el.textContent = count;
      el.hidden = count === 0;
      el.classList.remove("bump");
      void el.offsetWidth;
      if (count > 0) el.classList.add("bump");
    });

    products.forEach(p => {
      const qty = cart.get(p.id) || 0;
      p.card.classList.toggle("in-cart", qty > 0);
      const qtyEl = p.card.querySelector(".cart-qty");
      const removeBtn = p.card.querySelector(".btn-cart-remove");
      if (qtyEl) qtyEl.textContent = qty;
      if (removeBtn) removeBtn.disabled = qty === 0;
    });

    if (cartModal.classList.contains("open")) renderCartModal();
  }

  function renderCartModal() {
    if (lastOrder) {
      cartFoot.style.display = "none";
      cartBody.innerHTML = `
        <div class="cart-success">
          <i class="fa fa-check-circle"></i>
          <h3>${lastOrder.paidByCard ? "Payment Successful!" : "Order Confirmed!"}</h3>
          <p>Order <strong>${lastOrder.number}</strong> &bull; ${lastOrder.items} item(s) &bull; ${money(lastOrder.total)}</p>
          <p>${lastOrder.paidByCard ? "Paid by <strong>" + escapeHtml(lastOrder.payment) + "</strong>." : "Please prepare <strong>cash</strong> to pay when your order arrives."}</p>
          <p>Our couriers are preparing your meal for delivery to <strong>${escapeHtml(lastOrder.address)}</strong>.</p>
          <div class="cart-success-actions">
            <button type="button" class="btn-coral-cta" id="cartTrackBtn"><i class="fa fa-truck"></i> Track My Order</button>
            <button type="button" class="btn-ocean-outline" id="cartDoneBtn">Done</button>
          </div>
        </div>`;
      document.getElementById("cartDoneBtn").addEventListener("click", closeCart);
      document.getElementById("cartTrackBtn").addEventListener("click", function () {
        closeCart();
        openMember("orders");
      });
      return;
    }

    cartFoot.style.display = "";
    const subtotal = cartTotal();

    const usable = usableCoupons();
    if (!usable.some(c => c.code === selectedCoupon && couponEligible(c, subtotal))) selectedCoupon = "";
    couponSelect.innerHTML = '<option value="">No coupon</option>' + usable.map(c => {
      const ok = couponEligible(c, subtotal);
      const note = couponNote(c, subtotal);
      return `<option value="${escapeHtml(c.code)}"${ok ? "" : " disabled"}${c.code === selectedCoupon ? " selected" : ""}>${escapeHtml(c.code)} - ${escapeHtml(c.short)}${note}</option>`;
    }).join("");

    const coupon = usable.find(c => c.code === selectedCoupon);
    const discount = couponDiscount(coupon, subtotal);
    cartSubtotalEl.textContent = money(subtotal);
    cartDiscountLine.hidden = discount === 0;
    cartDiscountEl.textContent = "-" + money(discount);
    cartTotalEl.textContent = money(payableTotal(subtotal, discount));
    confirmBtn.disabled = cart.size === 0;

    if (cart.size === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <i class="fa fa-shopping-cart"></i>
          <p>Your cart is empty.<br>Add something delicious from the menu!</p>
        </div>`;
      return;
    }

    let html = "";
    cart.forEach((qty, id) => {
      const p = products[id];
      html += `
        <div class="cart-item" data-id="${id}">
          <img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.title)}">
          <div class="cart-item-info">
            <p class="cart-item-title">${escapeHtml(p.title)}</p>
            <span class="cart-item-unit">${money(p.price)} each</span>
          </div>
          <div class="cart-item-qty">
            <button type="button" data-act="minus" aria-label="Decrease quantity"><i class="fa fa-minus"></i></button>
            <span>${qty}</span>
            <button type="button" data-act="plus" aria-label="Increase quantity"><i class="fa fa-plus"></i></button>
          </div>
          <div class="cart-item-sub">${money(p.price * qty)}</div>
          <button type="button" class="cart-item-delete" data-act="delete" title="Remove item" aria-label="Remove item"><i class="fa fa-trash"></i></button>
        </div>`;
    });
    cartBody.innerHTML = html;
  }

  // Guests (no account) get contact fields; registered members use their profile.
  function syncGuestUI() {
    const guest = !member.registered;
    guestRow.hidden = !guest;
    guestError.hidden = true;
    const saveLabel = addressSave.closest("label");
    if (saveLabel) saveLabel.hidden = guest;
    if (guest) addressSave.checked = false;
  }

  function openCart() {
    lastOrder = null;
    syncGuestUI();
    if (!addressInput.value && typeof member !== "undefined") {
      addressInput.value = member.dorm || "";
      if (addressInput.selectedIndex === -1) addressInput.value = "";
    }
    addressError.hidden = true;
    addressInput.classList.remove("invalid");
    paymentError.hidden = true;
    paymentSelect.classList.remove("invalid");
    cardError.hidden = true;
    cartModal.classList.add("open");
    document.body.style.overflow = "hidden";
    renderCartModal();
  }

  function closeCart() {
    cartModal.classList.remove("open");
    document.body.style.overflow = "";
    lastOrder = null;
  }

  products.forEach(p => {
    p.card.querySelector(".btn-cart-add")?.addEventListener("click", () => {
      addToCart(p.id);
      showToast(`Added to cart: ${p.title}`);
    });
    p.card.querySelector(".btn-cart-remove")?.addEventListener("click", () => {
      removeOne(p.id);
      showToast(`Removed from cart: ${p.title}`);
    });
  });

  cartTriggers.forEach(btn => btn.addEventListener("click", openCart));

  cartBody.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = Number(btn.closest(".cart-item").getAttribute("data-id"));
    const act = btn.getAttribute("data-act");
    if (act === "plus") addToCart(id);
    else if (act === "minus") removeOne(id);
    else if (act === "delete") removeAll(id);
  });

  // ---- Payment method (cash / credit card) ----
  function showCardError(msg, input) {
    cardError.textContent = msg;
    cardError.hidden = false;
    if (input) input.focus();
  }

  function validateCard() {
    const digits = cardNumberInput.value.replace(/\D/g, "");
    if (digits.length !== 16) {
      showCardError("Please enter a valid 16-digit card number.", cardNumberInput);
      return null;
    }
    const m = /^(\d{2})\/(\d{2})$/.exec(cardExpiryInput.value.trim());
    if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) {
      showCardError("Please enter the expiry date as MM/YY.", cardExpiryInput);
      return null;
    }
    const now = new Date();
    const expired = Number("20" + m[2]) < now.getFullYear() ||
      (Number("20" + m[2]) === now.getFullYear() && Number(m[1]) < now.getMonth() + 1);
    if (expired) {
      showCardError("This card has expired.", cardExpiryInput);
      return null;
    }
    if (!/^\d{3,4}$/.test(cardCvvInput.value)) {
      showCardError("Please enter the 3 or 4-digit security code.", cardCvvInput);
      return null;
    }
    cardError.hidden = true;
    return digits.slice(-4);
  }

  function resetPaymentForm() {
    paymentSelect.value = "";
    cardFields.hidden = true;
    cardNumberInput.value = "";
    cardExpiryInput.value = "";
    cardCvvInput.value = "";
    cardError.hidden = true;
    paymentError.hidden = true;
    paymentSelect.classList.remove("invalid");
  }

  paymentSelect.addEventListener("change", function () {
    paymentError.hidden = true;
    this.classList.remove("invalid");
    cardFields.hidden = this.value !== "card";
    cardError.hidden = true;
    if (this.value === "card") cardNumberInput.focus();
  });

  cardNumberInput.addEventListener("input", function () {
    const d = this.value.replace(/\D/g, "").slice(0, 16);
    this.value = d.replace(/(.{4})/g, "$1 ").trim();
  });

  cardExpiryInput.addEventListener("input", function () {
    const d = this.value.replace(/\D/g, "").slice(0, 4);
    this.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  });

  cardCvvInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 4);
  });

  confirmBtn.addEventListener("click", function () {
    if (cart.size === 0) return;
    let contact = null;
    if (!member.registered) {
      const gName = guestNameInput.value.trim();
      const gPhone = guestPhoneInput.value.trim();
      if (!gName || gPhone.replace(/\D/g, "").length < 8) {
        guestError.hidden = false;
        (gName ? guestPhoneInput : guestNameInput).focus();
        return;
      }
      guestError.hidden = true;
      contact = { name: gName, phone: gPhone, guest: true };
    }
    const address = addressInput.value.trim();
    if (!address) {
      addressError.hidden = false;
      addressInput.classList.add("invalid");
      addressInput.focus();
      return;
    }
    const method = paymentSelect.value;
    if (!method) {
      paymentError.hidden = false;
      paymentSelect.classList.add("invalid");
      paymentSelect.focus();
      return;
    }
    let payment = "Cash";
    if (method === "card") {
      const last4 = validateCard();
      if (!last4) return;
      payment = "Credit Card (**** " + last4 + ")";
    }
    const subtotal = cartTotal();
    const coupon = usableCoupons().find(c => c.code === selectedCoupon && couponEligible(c, subtotal));
    const total = payableTotal(subtotal, couponDiscount(coupon, subtotal));
    const number = "AB-" + Math.floor(1000 + Math.random() * 9000);
    const orderItems = [];
    cart.forEach((qty, id) => orderItems.push({ title: products[id].title, qty: qty, price: products[id].price }));
    lastOrder = { number: number, items: cartItemCount(), total: total, address: address, payment: payment, paidByCard: method === "card" };
    if (member.registered && addressSave.checked) {
      member.dorm = address;
      addressSave.checked = false;
    }
    recordOrder({ number: number, createdAt: Date.now(), items: orderItems, total: total, currency: "TWD", address: address, payment: payment, contact: contact, coupon: coupon ? coupon.code : "" }, coupon);
        // 同步將訂單寫入 MySQL 資料庫
    const summaryText = orderItems.map(i => `${i.title} x${i.qty}`).join(", ");
    fetch("checkout.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name: contact ? contact.name : (member.name || "Member"),
        student_id: contact ? contact.phone : (member.phone || "Registered"),
        dorm_room: address,
        items_summary: summaryText + " (" + payment + ")",
        total_price: total
      })
    }).catch(err => console.error("Order DB sync error:", err));
    selectedCoupon = "";
    resetPaymentForm();
    cart.clear();
    refreshCart();
    renderCartModal();
  });

  [guestNameInput, guestPhoneInput].forEach(el => el.addEventListener("input", function () {
    guestError.hidden = true;
  }));

  addressInput.addEventListener("change", function () {
    if (this.value) {
      addressError.hidden = true;
      this.classList.remove("invalid");
    }
  });

  couponSelect.addEventListener("change", function () {
    selectedCoupon = this.value;
    renderCartModal();
  });

  continueBtn.addEventListener("click", closeCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartModal.addEventListener("click", function (e) {
    if (e.target === cartModal) closeCart();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (slotModal && slotModal.classList.contains("open")) closeSlot();
    else if (memberModal.classList.contains("open")) closeMember();
    else if (cartModal.classList.contains("open")) closeCart();
    else if (modal && modal.style.display === "block") modal.style.display = "none";
  });

  // -------------------------------------------------------------------------
  // 5. Member Center & Ocean Lucky Spin Logic
  // -------------------------------------------------------------------------
  const memberModal = document.getElementById("memberModal");
  const memberHero = document.getElementById("memberHero");
  const memberBody = document.getElementById("memberBody");
  const memberTabs = document.querySelectorAll(".member-tab");
  const orderBadges = document.querySelectorAll(".order-badge");
  const MEMBER_KEY = "aquabites_member_v3";

  const STAGES = [
    { name: "Order Received",   icon: "fa-file-text-o", msg: "We got your order! The kitchen will start on it shortly." },
    { name: "Preparing",        icon: "fa-cutlery",     msg: "Our chefs are preparing your meal fresh right now." },
    { name: "Ready for Pickup", icon: "fa-shopping-bag", msg: "Your order is ready! Please pick it up at your dorm drop-off station." },
    { name: "Completed",        icon: "fa-check-circle", msg: "Order completed. Enjoy your meal!" }
  ];
  const STAGE_LIMITS = [10, 30, 50]; 

  function todayISO() {
    const d = new Date();
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function defaultMember() {
    return {
      registered: false,
      name: "",
      email: "",
      phone: "",
      dorm: "",
      since: "",
      orders: [],
      coupons: [],              
      spins: { date: "", used: 0 }, 
      slotV: 1
    };
  }

  function loadMember() {
    try {
      const raw = localStorage.getItem(MEMBER_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const m = Object.assign(defaultMember(), saved);
        delete m.studentId;
        // Members saved before guest checkout existed stay registered.
        if (saved.registered === undefined) m.registered = true;
        // Remove the old sample order from previously saved member data.
        m.orders = (Array.isArray(m.orders) ? m.orders : []).filter(order =>
          !(order.number === "AB-4821" &&
            order.createdAt === new Date("2026-10-28T12:30:00").getTime() &&
            order.items?.[0]?.title === "Pacific Grilled Salmon Rice Bowl" &&
            order.items?.[1]?.title === "Mermaid Blue Spirulina Smoothie")
        );
        if (m.dorm === "Hall 3, Room 402") {
          m.dorm = "Tsui-heng Dormitory A";
        } else if (m.dorm && m.dorm.startsWith("Cuiheng Villa Building ")) {
          m.dorm = m.dorm.replace("Cuiheng Villa Building ", "Tsui-heng Dormitory ");
        } else if (m.dorm && m.dorm.startsWith("Wuling Villas ")) {
          m.dorm = m.dorm.replace("Wuling Villas ", "Wuling Dormitory ");
        }
        if (!saved.slotV) { m.coupons = []; m.slotV = 1; }
        return m;
      }
    } catch (err) { }
    return defaultMember();
  }

  function saveMember() {
    try { localStorage.setItem(MEMBER_KEY, JSON.stringify(member)); } catch (err) { }
  }

  const member = loadMember();
  // Each page load starts a fresh three-spin session; keep saved coupons and orders.
  member.spins = { date: todayISO(), used: 0, wins: 0 };
  let memberTab = "profile";
  let editingProfile = false;

  function couponStatus(c) {
    if (c.used) return "used";
    if (c.expires < todayISO()) return "expired";
    return "available";
  }

  function usableCoupons() {
    return member.coupons.filter(c => couponStatus(c) === "available");
  }

  function elapsedSeconds(order) {
    return Math.max(0, (Date.now() - order.createdAt) / 1000);
  }

  function orderStage(order) {
    const t = elapsedSeconds(order);
    for (let i = 0; i < STAGE_LIMITS.length; i++) {
      if (t < STAGE_LIMITS[i]) return i;
    }
    return STAGES.length - 1;
  }

  function activeOrderCount() {
    return member.orders.filter(o => orderStage(o) < STAGES.length - 1).length;
  }

  function formatOrderTime(ts) {
    const d = new Date(ts);
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  const lastStages = {}; 
  member.orders.forEach(o => { lastStages[o.number] = orderStage(o); });

  function updateOrderBadges() {
    const n = activeOrderCount();
    orderBadges.forEach(el => {
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  function recordOrder(order, coupon) {
    if (coupon) {
      const owned = member.coupons.find(c => c.code === coupon.code);
      if (owned) owned.used = true;
    }
    member.orders.unshift(order);
    member.orders = member.orders.slice(0, 20); 
    lastStages[order.number] = orderStage(order);
    saveMember();
    updateOrderBadges();
    if (memberModal.classList.contains("open")) renderMember();
  }

  function renderMemberHero() {
    const initials = member.name.trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const active = activeOrderCount();
    const guest = !member.registered;
    memberHero.innerHTML = `
      <div class="member-avatar">${guest ? '<i class="fa fa-user-o"></i>' : escapeHtml(initials || "AQ")}</div>
      <div class="member-hero-info">
        <h3>${guest ? "Guest" : escapeHtml(member.name)}</h3>
        ${guest ? '<small style="color:var(--color-text-muted)">Not signed up &mdash; you can still order!</small>' : ""}
      </div>
      <div class="member-hero-points">
        <strong>${active}</strong>
        <span>active order${active === 1 ? "" : "s"}</span>
      </div>`;
  }

  function dormOptionsHtml(selected) {
    const wuling = [
      "Wuling Dormitory One",
      "Wuling Dormitory Two",
      "Wuling Dormitory Three",
      "Wuling Dormitory Four"
    ];
    const tsuiheng = [
      "Tsui-heng Dormitory A",
      "Tsui-heng Dormitory B",
      "Tsui-heng Dormitory C",
      "Tsui-heng Dormitory D",
      "Tsui-heng Dormitory E",
      "Tsui-heng Dormitory F",
      "Tsui-heng Dormitory G",
      "Tsui-heng Dormitory H",
      "Tsui-heng Dormitory L"
    ];
    const international = ["International Village"];

    let customOption = "";
    if (selected && !wuling.includes(selected) && !tsuiheng.includes(selected) && !international.includes(selected)) {
      customOption = `<option value="${escapeHtml(selected)}" selected>${escapeHtml(selected)}</option>`;
    }

    return `
      <option value="" disabled ${!selected ? "selected" : ""}>Select your dorm...</option>
      ${customOption}
      <optgroup label="Wuling Dormitory">
        ${wuling.map(d => `<option value="${escapeHtml(d)}" ${d === selected ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
      </optgroup>
      <optgroup label="Tsui-heng Dormitory">
        ${tsuiheng.map(d => `<option value="${escapeHtml(d)}" ${d === selected ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
      </optgroup>
      <optgroup label="International Village">
        ${international.map(d => `<option value="${escapeHtml(d)}" ${d === selected ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
      </optgroup>`;
  }

  function renderProfileTab() {
    const guest = !member.registered;
    if (!guest && !editingProfile) {
      memberBody.innerHTML = `
        <div class="member-info-row"><span>Name</span><strong>${escapeHtml(member.name)}</strong></div>
        <div class="member-info-row"><span>Email</span><strong>${escapeHtml(member.email)}</strong></div>
        <div class="member-info-row"><span>Phone</span><strong>${escapeHtml(member.phone)}</strong></div>
        <div class="member-info-row"><span>Dorm Address</span><strong>${escapeHtml(member.dorm)}</strong></div>
        <div class="member-info-row"><span>Member Since</span><strong>${escapeHtml(member.since)}</strong></div>
        <div class="member-btn-row">
          <button type="button" class="btn-ocean-primary" id="editProfileBtn"><i class="fa fa-pencil"></i> Edit Profile</button>
        </div>`;
      document.getElementById("editProfileBtn").addEventListener("click", function () {
        editingProfile = true;
        renderMember();
      });
      return;
    }

    // Guests see a sign-up form; members editing see the same form with their data.
    const nameVal = member.name || guestNameInput.value.trim();
    const phoneVal = member.phone || guestPhoneInput.value.trim();
    memberBody.innerHTML = `
      ${guest ? '<div class="member-guest-banner"><i class="fa fa-info-circle"></i> You don\'t need an account to order &mdash; just add items and check out as a guest. Sign up only if you want to save your details and track your orders under a profile.</div>' : ""}
      <form class="member-form" id="profileForm">
        <label>Name<input name="name" type="text" required maxlength="40" value="${escapeHtml(nameVal)}"></label>
        <label>Email<input name="email" type="email" required value="${escapeHtml(member.email)}"></label>
        <label>Phone<input name="phone" type="tel" value="${escapeHtml(phoneVal)}"></label>
        <label>Dorm Address
          <select name="dorm">
            ${dormOptionsHtml(member.dorm)}
          </select>
        </label>
        <div class="member-btn-row">
          ${guest ? "" : '<button type="button" class="btn-ocean-outline" id="cancelProfileBtn">Cancel</button>'}
          <button type="submit" class="btn-ocean-primary"><i class="fa fa-check"></i> ${guest ? "Create Account" : "Save"}</button>
        </div>
      </form>`;
    const cancelBtn = document.getElementById("cancelProfileBtn");
    if (cancelBtn) cancelBtn.addEventListener("click", function () {
      editingProfile = false;
      renderMember();
    });
    document.getElementById("profileForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const data = new FormData(this);
      member.name = (data.get("name") || "").toString().trim() || member.name;
      member.email = (data.get("email") || "").toString().trim() || member.email;
      member.phone = (data.get("phone") || "").toString().trim();
      member.dorm = (data.get("dorm") || "").toString().trim();
      const justRegistered = !member.registered;
      if (justRegistered) {
        member.registered = true;
        member.since = todayISO();
      }
      saveMember();
      editingProfile = false;
      renderMember();
      showToast(justRegistered ? "Account created \u2014 welcome aboard!" : "Profile updated");
    });
  }

  function orderCardHtml(order) {
    const stage = orderStage(order);
    const finished = stage === STAGES.length - 1;
    const steps = STAGES.map((s, i) => {
      const cls = i < stage ? "done" : (i === stage ? (finished ? "done current" : "current") : "");
      const icon = i < stage || (finished && i === stage) ? "fa-check" : s.icon;
      return `
        <div class="order-step ${cls}">
          <div class="order-step-dot"><i class="fa ${icon}"></i></div>
          <div class="order-step-label">${escapeHtml(s.name)}</div>
        </div>`;
    }).join("");

    const remaining = Math.ceil(STAGE_LIMITS[stage] - elapsedSeconds(order));
    const nextInfo = finished ? "" : `<span class="order-next">Next update in ${remaining}s</span>`;
    const itemsText = order.items.map(it => `${it.qty}&times; ${escapeHtml(it.title)}`).join(", ");

    return `
      <div class="order-card ${finished ? "is-complete" : "is-active"}">
        <div class="order-card-head">
          <div><strong>${escapeHtml(order.number)}</strong><small>${escapeHtml(formatOrderTime(order.createdAt))}</small></div>
          <div class="order-card-total">${money(order.total, order.currency || "legacy")}</div>
        </div>
        <div class="order-steps">${steps}</div>
        <div class="order-status-msg"><strong>${escapeHtml(STAGES[stage].name)}</strong> &mdash; ${escapeHtml(STAGES[stage].msg)} ${nextInfo}</div>
        <div class="order-items">${itemsText}${order.coupon ? " &bull; Coupon: " + escapeHtml(order.coupon) : ""}</div>
        ${order.contact ? '<div class="order-items"><i class="fa fa-user-o"></i> ' + (order.contact.guest ? "Guest: " : "") + escapeHtml(order.contact.name) + " &bull; " + escapeHtml(order.contact.phone) + "</div>" : ""}
        ${order.address ? '<div class="order-items"><i class="fa fa-map-marker"></i> Deliver to: ' + escapeHtml(order.address) + "</div>" : ""}
        ${order.payment ? '<div class="order-items"><i class="fa fa-credit-card"></i> Payment: ' + escapeHtml(order.payment) + "</div>" : ""}
      </div>`;
  }

  function renderOrdersTab() {
    const sorted = member.orders.slice().sort((a, b) => b.createdAt - a.createdAt);
    const active = sorted.filter(o => orderStage(o) < STAGES.length - 1);
    const done = sorted.filter(o => orderStage(o) === STAGES.length - 1);

    if (sorted.length === 0) {
      memberBody.innerHTML = `
        <div class="cart-empty">
          <i class="fa fa-truck"></i>
          <p>No orders yet.<br>Place an order and track it here!</p>
        </div>`;
      return;
    }
    memberBody.innerHTML = `
      <div class="member-section-title">In Progress (${active.length})</div>
      ${active.length ? active.map(orderCardHtml).join("") : '<div class="points-hint" style="padding:8px 0 4px">No active orders right now.</div>'}
      ${done.length ? '<div class="member-section-title">Completed (' + done.length + ')</div>' + done.map(orderCardHtml).join("") : ""}`;
  }

  function couponCardHtml(c) {
    const status = couponStatus(c);
    const off = '<small style="display:block;font-size:11px">OFF</small>';
    const valueLabel = c.type === "percent" ? c.value + "%" + off : "$" + c.value + off;
    const action = status === "available"
      ? `<button type="button" class="btn-ocean-primary mini-btn" data-use-coupon="${escapeHtml(c.code)}">Use in Cart</button>`
      : `<span class="mini-btn" style="color:#94a3b8;font-weight:700">${status === "used" ? "Used" : "Expired"}</span>`;
    return `
      <div class="coupon-card ${status === "available" ? "" : "inactive"}">
        <div class="coupon-value">${valueLabel}</div>
        <div class="coupon-info">
          <strong>${escapeHtml(c.title)}</strong>
          <small>${escapeHtml(c.desc)}</small>
          <span class="coupon-code">${escapeHtml(c.code)}</span>
          <small>Expires ${escapeHtml(c.expires)}</small>
        </div>
        ${action}
      </div>`;
  }

  // ---- Ocean Lucky Spin (slot machine) ----
  const DAILY_SPINS = 3;        // spins allowed per page load
  const WIN_CHANCE = 0.3;       // chance that a single spin is a win (30%)
  const MAX_WINS_PER_DAY = 1;   // maximum one winning spin per page load

  const SLOT_SYMBOLS = {
    fish: {
      weight: 30,
      prize: { base: "FISH10", title: "Lucky Fish Catch", desc: "10% off any order", short: "10% off", type: "percent", value: 10, min: 0 },
      svg: '<svg viewBox="0 0 64 64" class="slot-svg"><ellipse cx="27" cy="32" rx="19" ry="13" fill="#ff9f1c"/><path d="M44 32 L60 19 Q56 32 60 45 Z" fill="#ff6b6b"/><path d="M19 21 Q27 11 37 21 Z" fill="#ff6b6b"/><path d="M30 20 Q35 32 30 44" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="15" cy="29" r="3.6" fill="#fff"/><circle cx="14.2" cy="29" r="1.8" fill="#03045e"/></svg>'
    },
    shell: {
      weight: 28,
      prize: { base: "SHELL3", title: "Seashell Savings", desc: "3% off any order", short: "3% off", type: "percent", value: 3, min: 0 },
      svg: '<svg viewBox="0 0 64 64" class="slot-svg"><path d="M32 8 C14 8 6 24 8 38 C10 48 20 54 32 54 C44 54 54 48 56 38 C58 24 50 8 32 8Z" fill="#ffafcc"/><path d="M32 54 L12 30 M32 54 L20 14 M32 54 L32 10 M32 54 L44 14 M32 54 L52 30" stroke="#f08ab0" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M25 54 L39 54 L36 60 L28 60Z" fill="#f4a6c0"/></svg>'
    },
    anchor: {
      weight: 20,
      prize: { base: "ANCHOR5", title: "Captain's Anchor", desc: "5% off any order", short: "5% off", type: "percent", value: 5, min: 0 },
      svg: '<svg viewBox="0 0 64 64" class="slot-svg"><g stroke="#0077b6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="32" cy="11" r="5"/><path d="M32 17 L32 54"/><path d="M22 25 L42 25"/><path d="M10 40 Q14 56 32 56 Q50 56 54 40"/><path d="M10 40 L6 47 M10 40 L17 45 M54 40 L47 45 M54 40 L58 47"/></g></svg>'
    },
    jelly: {
      weight: 14,
      prize: { base: "JELLY15", title: "Jellyfish Jackpot", desc: "15% off any order", short: "15% off", type: "percent", value: 15, min: 0 },
      svg: '<svg viewBox="0 0 64 64" class="slot-svg"><path d="M10 32 C10 8 54 8 54 32 Z" fill="#c77dff"/><path d="M18 20 Q24 13 32 13" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/><g stroke="#b15cf5" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M17 32 Q12 42 18 48 Q22 54 17 59"/><path d="M26 32 Q22 42 28 48 Q32 54 27 59"/><path d="M36 32 Q32 42 38 48 Q42 54 37 59"/><path d="M46 32 Q42 42 48 48 Q52 54 47 59"/></g><circle cx="25" cy="24" r="2.2" fill="#03045e"/><circle cx="39" cy="24" r="2.2" fill="#03045e"/></svg>'
    },
    pearl: {
      weight: 8,
      prize: { base: "PEARL20", title: "Pearl Treasure", desc: "20% off any order", short: "20% off", type: "percent", value: 20, min: 0 },
      svg: '<svg viewBox="0 0 64 64" class="slot-svg"><path d="M7 36 C9 15 55 15 57 36 Z" fill="#90e0ef"/><path d="M7 37 C9 56 55 56 57 37 Z" fill="#00b4d8"/><path d="M20 22 L24 36 M32 19 L32 36 M44 22 L40 36" stroke="#48cae4" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="35" r="10" fill="#fff4fb" stroke="#d7b8f0" stroke-width="2"/><circle cx="28.5" cy="31.5" r="3" fill="#fff"/></svg>'
    }
  };
  const SLOT_KEYS = Object.keys(SLOT_SYMBOLS);

  let spinning = false;
  let pendingCoupon = null;

  function dateISO(d) {
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function spinsLeft() {
    if (!member.spins || member.spins.date !== todayISO()) member.spins = { date: todayISO(), used: 0, wins: 0 };
    if (typeof member.spins.wins !== "number") member.spins.wins = 0;
    return Math.max(0, DAILY_SPINS - member.spins.used);
  }

  function canWinNow() {
    spinsLeft(); // make sure today's record exists
    return member.spins.wins < MAX_WINS_PER_DAY;
  }

  function randomKey() {
    return SLOT_KEYS[Math.floor(Math.random() * SLOT_KEYS.length)];
  }

  function rollSlot() {
    if (canWinNow() && Math.random() < WIN_CHANCE) {
      const total = SLOT_KEYS.reduce((n, k) => n + SLOT_SYMBOLS[k].weight, 0);
      let r = Math.random() * total;
      for (const k of SLOT_KEYS) {
        r -= SLOT_SYMBOLS[k].weight;
        if (r <= 0) return [k, k, k];
      }
      return ["fish", "fish", "fish"];
    }
    let out;
    do { out = [randomKey(), randomKey(), randomKey()]; } while (out[0] === out[1] && out[1] === out[2]);
    return out;
  }

  function grantCoupon(key) {
    const p = SLOT_SYMBOLS[key].prize;
    const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    let code;
    do {
      let suffix = "";
      for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
      code = p.base + "-" + suffix;
    } while (member.coupons.some(c => c.code === code));
    const exp = new Date();
    exp.setDate(exp.getDate() + 7);
    const coupon = { code: code, title: p.title, desc: p.desc, short: p.short, type: p.type, value: p.value, min: p.min, expires: dateISO(exp), used: false };
    member.coupons.unshift(coupon);
    saveMember();
    return coupon;
  }

  function slotSymHtml(key) {
    return `<div class="slot-sym">${SLOT_SYMBOLS[key].svg}</div>`;
  }

  function initSlotMachineDOM() {
    const windowContainer = document.getElementById("slotWindowContainer");
    const paytableContainer = document.getElementById("slotPaytableContainer");
    if (!windowContainer || !paytableContainer) return;

    const start = ["fish", "pearl", "anchor"];
    windowContainer.innerHTML = start.map(k => `<div class="slot-reel"><div class="slot-strip" data-sym="${k}">${slotSymHtml(k)}</div></div>`).join("");
    const paytableKeys = [...SLOT_KEYS].sort((a, b) => SLOT_SYMBOLS[a].prize.value - SLOT_SYMBOLS[b].prize.value);
    paytableContainer.innerHTML = paytableKeys.map(k => `<div class="slot-pay"><span class="slot-pay-ico">${SLOT_SYMBOLS[k].svg}</span><span>&times;3 = ${escapeHtml(SLOT_SYMBOLS[k].prize.short)}</span></div>`).join("");
    
    updateSlotStatus();
  }

  function updateSlotStatus() {
    const left = spinsLeft();
    const label = document.getElementById("slotSpinsLeft");
    const btn = document.getElementById("slotSpinBtn");
    if (label) label.textContent = left > 0 ? `Spins left: ${left}/${DAILY_SPINS}` : "No spins left - refresh the page to play again!";
    if (btn) btn.disabled = spinning || left === 0;
  }

  function setSlotMsg(text, cls) {
    const el = document.getElementById("slotMsg");
    if (!el) return;
    el.textContent = text;
    el.className = "slot-msg" + (cls ? " " + cls : "");
  }

  function spinSlot() {
    if (spinning) return;
    if (spinsLeft() <= 0) {
      showToast("No spins left - refresh the page to play again!");
      return;
    }
    const machine = document.getElementById("slotMachine");
    if (!machine) return;
    spinning = true;
    member.spins.used += 1;

    const result = rollSlot();
    const won = result[0] === result[1] && result[1] === result[2];
    if (won) member.spins.wins += 1;
    pendingCoupon = won ? grantCoupon(result[0]) : null; // grantCoupon saves the member data
    saveMember();
    machine.classList.remove("win", "lose");
    machine.classList.add("spinning");
    const lever = machine.querySelector(".slot-lever");
    lever.classList.add("pulled");
    setTimeout(() => lever.classList.remove("pulled"), 550);
    setSlotMsg("Diving for treasure...");
    updateSlotStatus();

    machine.querySelectorAll(".slot-strip").forEach((strip, i) => {
      const seq = [strip.getAttribute("data-sym")];
      const extra = 14 + i * 6;
      for (let n = 0; n < extra; n++) seq.push(randomKey());
      seq.push(result[i]);
      strip.style.transition = "none";
      strip.style.transform = "translateY(0)";
      strip.innerHTML = seq.map(slotSymHtml).join("");
      strip.getBoundingClientRect(); 
      strip.style.transition = `transform ${1800 + i * 700}ms cubic-bezier(0.17, 0.67, 0.21, 1)`;
      strip.style.transform = `translateY(-${((seq.length - 1) / seq.length) * 100}%)`;
      strip.setAttribute("data-sym", result[i]);
    });

    setTimeout(() => finishSpin(result), 1800 + 2 * 700 + 300);
  }

  function finishSpin(result) {
    spinning = false;
    const won = result[0] === result[1] && result[1] === result[2];
    const coupon = won ? pendingCoupon : null;
    pendingCoupon = null;

    const machine = document.getElementById("slotMachine");
    if (machine) {
      machine.classList.remove("spinning");
      machine.classList.add(won ? "win" : "lose");
      machine.querySelectorAll(".slot-strip").forEach((strip, i) => {
        strip.style.transition = "none";
        strip.style.transform = "translateY(0)";
        strip.innerHTML = slotSymHtml(result[i]);
      });
    }
    updateSlotStatus();

    if (!won) {
      setSlotMsg("So close! Try again.", "lose");
      return;
    }

    setSlotMsg(`You won ${coupon.short}! Check your member coupons.`, "win");
    showToast(`You won ${coupon.short}! Code ${coupon.code} added.`);
  }

  const slotMachineEl = document.getElementById("slotMachine");
  if (slotMachineEl) {
    slotMachineEl.addEventListener("click", function (e) {
      if (e.target.closest("[data-spin]")) {
        spinSlot();
      }
    });
  }

  // ---- Lucky Spin popup (opened from the left sidebar button) ----
  function openSlot() {
    if (!slotModal) return;
    if (!spinning) {
      const machine = document.getElementById("slotMachine");
      if (machine) machine.classList.remove("win", "lose", "spinning");
      setSlotMsg("Pull the lever or tap the ribbonfish!");
    }
    updateSlotStatus();
    slotModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeSlot() {
    if (!slotModal) return;
    slotModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-slot]").forEach(btn => {
    btn.addEventListener("click", function () {
      if (typeof window.w3_close === "function") window.w3_close(); // close mobile drawer
      openSlot();
    });
  });

  const closeSlotBtn = document.getElementById("closeSlotBtn");
  if (closeSlotBtn) closeSlotBtn.addEventListener("click", closeSlot);

  if (slotModal) {
    slotModal.addEventListener("click", function (e) {
      if (e.target === slotModal) closeSlot();
    });
  }

  const slotViewCouponsBtn = document.getElementById("slotViewCouponsBtn");
  if (slotViewCouponsBtn) {
    slotViewCouponsBtn.addEventListener("click", function () {
      closeSlot();
      openMember("coupons");
    });
  }

  function renderCouponsTab() {
    const available = member.coupons.filter(c => couponStatus(c) === "available");
    const inactive = member.coupons.filter(c => couponStatus(c) !== "available");
    memberBody.innerHTML = `
      <div class="member-section-title">My Coupons (${available.length})</div>
      ${available.length ? available.map(couponCardHtml).join("") : '<div class="points-hint" style="padding:12px 0">No coupons yet. Tap the Coupon Lucky Spin button in the left sidebar to win one!</div>'}
      ${inactive.length ? '<div class="member-section-title">Used &amp; Expired</div>' + inactive.map(couponCardHtml).join("") : ""}`;
  }

  function renderMember() {
    renderMemberHero();
    memberTabs.forEach(t => t.classList.toggle("active", t.getAttribute("data-tab") === memberTab));
    if (memberTab === "profile") renderProfileTab();
    else if (memberTab === "orders") renderOrdersTab();
    else renderCouponsTab();
  }

  function openMember(tab) {
    memberTab = tab || "profile";
    editingProfile = false;
    memberModal.classList.add("open");
    document.body.style.overflow = "hidden";
    renderMember();
  }

  function closeMember() {
    memberModal.classList.remove("open");
    document.body.style.overflow = "";
    editingProfile = false;
  }

  document.querySelectorAll(".member-trigger").forEach(btn => {
    btn.addEventListener("click", () => openMember(activeOrderCount() > 0 ? "orders" : "profile"));
  });
  document.getElementById("closeMemberBtn").addEventListener("click", closeMember);
  memberModal.addEventListener("click", function (e) {
    if (e.target === memberModal) closeMember();
  });
  memberTabs.forEach(tab => {
    tab.addEventListener("click", function () {
      memberTab = this.getAttribute("data-tab");
      editingProfile = false;
      renderMember();
    });
  });

  memberBody.addEventListener("click", function (e) {
    const useBtn = e.target.closest("[data-use-coupon]");
    if (useBtn) {
      selectedCoupon = useBtn.getAttribute("data-use-coupon");
      closeMember();
      openCart();
      if (cart.size === 0) showToast("Add items to your cart to use " + selectedCoupon);
    }
  });

  setInterval(function () {
    let changed = false;
    member.orders.forEach(o => {
      const st = orderStage(o);
      if (lastStages[o.number] !== st) {
        lastStages[o.number] = st;
        changed = true;
        showToast(`Order ${o.number}: ${STAGES[st].name}`);
      }
    });
    updateOrderBadges();
    if (memberModal.classList.contains("open") && memberTab === "orders") {
      if (changed) renderMemberHero();
      if (changed || activeOrderCount() > 0) {
        const top = memberBody.scrollTop;
        renderOrdersTab();
        memberBody.scrollTop = top;
      }
    }
  }, 1000);

  updateOrderBadges();

  function showToast(message) {
    let toast = document.getElementById("aquaToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "aquaToast";
      toast.style.position = "fixed";
      toast.style.bottom = "24px";
      toast.style.right = "24px";
      toast.style.backgroundColor = "#03045e";
      toast.style.color = "#ffffff";
      toast.style.padding = "14px 22px";
      toast.style.borderRadius = "30px";
      toast.style.boxShadow = "0 8px 24px rgba(3, 4, 94, 0.3)";
      toast.style.fontSize = "13px";
      toast.style.fontWeight = "600";
      toast.style.zIndex = "10000";
      toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa fa-check-circle" style="color:#48cae4;margin-right:8px"></i>${message}`;
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
    }, 2600);
  }

  // -------------------------------------------------------------------------
  // 6. Catch-a-Fish Game ("Can't decide what to eat?")
  //    Dishes are dealt out to the fish at random (re-dealt after every catch).
  // -------------------------------------------------------------------------
  // Ten luminous reef fish. Unique gradient IDs keep every palette independent.
  const FISH_ART = [
    ["#b7bdff", "#5757b2", "#efc4ff"],
    ["#ffc8ef", "#9b72d9", "#e8adff"],
    ["#fff7d3", "#e3b36c", "#ffe9b6"],
    ["#a9ebff", "#408bbd", "#b8c4ff"],
    ["#fff3af", "#e9b45a", "#ffe2bb"],
    ["#d5ffe6", "#50bca9", "#abf3d6"],
    ["#b2fff0", "#429eaf", "#f2c4ec"],
    ["#ffe2ad", "#f28a68", "#ffd1bd"],
    ["#ffd9e8", "#d17fa9", "#e9caff"],
    ["#e6f9ff", "#7599d5", "#cbdcff"]
  ].map(([light, deep, fin], i) => {
    const id = `reef-fish-${i}`;
    const round = i === 4;
    const angel = i === 2;
    const body = round ? 'M30 35 C30 5 88 4 98 33 C107 59 39 70 30 35Z'
      : 'M27 35 C39 12 77 11 95 27 Q108 35 96 43 C76 61 40 57 27 35Z';
    const tail = i === 1 || i === 8
      ? 'M33 35 C18 12 2 6 5 22 Q12 35 5 48 C0 68 23 54 33 35Z'
      : 'M33 35 C21 24 12 17 5 18 Q12 35 5 52 C16 53 26 42 33 35Z';
    let markings = '';
    if (i === 7) markings = '<path d="M46 17 Q38 35 47 53 M73 18 Q65 35 74 52" stroke="#fff7e8" stroke-width="8" opacity=".92" fill="none"/>';
    if (angel) markings = '<path d="M53 18 Q46 35 54 53 M72 19 Q66 35 73 51" stroke="'+deep+'" stroke-width="3" opacity=".45" fill="none"/>';
    if (i === 0) markings += '<path d="M74 19 Q75 3 94 7" stroke="#d7cdff" stroke-width="1.5" fill="none"/><circle cx="95" cy="8" r="7" fill="#fff0c9" opacity=".18"/><circle cx="95" cy="8" r="3" fill="#fff4d9"/>';
    if (i === 3) markings += '<path d="M99 32 L117 35 L99 37" fill="'+light+'"/>';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 70" class="fish-svg dream-fish" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${id}-body" x1=".2" y1="0" x2=".65" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${light}"/><stop offset=".4" stop-color="${deep}"/><stop offset=".78" stop-color="${fin}"/><stop offset="1" stop-color="${light}"/></linearGradient>
        <linearGradient id="${id}-fin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${fin}" stop-opacity=".2"/><stop offset=".48" stop-color="${fin}" stop-opacity=".85"/><stop offset="1" stop-color="#efffff" stop-opacity=".6"/></linearGradient>
        <radialGradient id="${id}-pearl" cx=".35" cy=".2" r=".8"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <clipPath id="${id}-clip"><path d="${body}"/></clipPath>
      </defs>
      <g class="dream-tail" fill="url(#${id}-fin)" stroke="${light}" stroke-opacity=".6" stroke-width=".65"><path d="${tail}"/><path d="M8 23 Q18 30 31 35 M7 35 H31 M8 47 Q18 40 31 35" fill="none" stroke-width=".55"/></g>
      <path class="dream-dorsal" d="${angel ? 'M43 23 Q51 1 59 4 L79 23 M48 48 Q57 69 61 66 L79 48' : 'M39 24 Q47 5 64 12 Q76 12 85 24 M44 48 Q57 65 79 49'}" fill="url(#${id}-fin)" stroke="${light}" stroke-opacity=".5" stroke-width=".65"/>
      <path d="${body}" fill="url(#${id}-body)" stroke="${light}" stroke-opacity=".65" stroke-width=".7"/>
      <g clip-path="url(#${id}-clip)">${markings}<path d="M31 40 Q65 62 99 38 Q78 62 47 52Z" fill="#edffff" opacity=".34"/>
      ${Array.from({length:18},(_,n)=>{const x=40+(n%6)*7,y=26+Math.floor(n/6)*8;return `<path d="M${x} ${y} q3 4 6 0" fill="none" stroke="${light}" stroke-opacity=".3" stroke-width=".65"/>`;}).join('')}
      <path d="${body}" fill="url(#${id}-pearl)"/></g>
      ${i === 0 || i === 3 ? markings : ''}
      <path class="dream-pectoral" d="M66 36 Q49 33 52 46 Q62 49 70 38Z" fill="url(#${id}-fin)" stroke="${light}" stroke-opacity=".5" stroke-width=".6"/>
      <path d="M79 27 Q74 35 80 42" stroke="${deep}" opacity=".4" stroke-width=".8" fill="none"/>
      <circle cx="89" cy="30" r="4.1" fill="${light}"/><circle cx="89.5" cy="30" r="2.8" fill="#12324f"/><circle cx="90.3" cy="28.8" r="1.05" fill="#fff"/>
      <path d="M99 36 q-2 2-4 1" stroke="${deep}" stroke-width=".8" fill="none" stroke-linecap="round"/>
      <path d="M42 24 Q58 16 74 22" stroke="#fff" stroke-opacity=".68" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <g fill="#fff" opacity=".8"><circle cx="47" cy="25" r=".8"/><circle cx="61" cy="21" r=".6"/><circle cx="57" cy="44" r=".65"/></g>
    </svg>`;
  });

  function initFishGame() {
    const tank = document.getElementById("fishTank");
    const layer = document.getElementById("fishLayer");
    const fishModal = document.getElementById("fishModal");
    const resultBody = document.getElementById("fishResultBody");
    const closeFishBtn = document.getElementById("closeFishBtn");
    if (!tank || !layer || !fishModal || !resultBody) return;

    const count = Math.min(products.length, FISH_ART.length);
    if (count === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FLOOR_H = 72;      // sandy floor the fish never dive into
    const fishes = [];
    let tankW = 0, tankH = 0;
    let busy = false;        // true from the moment a fish is caught until the popup closes
    let visible = true;
    let running = false;
    let lastTs = 0;
    let rafId = 0;

    // Shuffle swim lanes so fish aren't stacked in menu order
    const lanes = Array.from({ length: count }, (_, i) => i);
    for (let i = lanes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lanes[i], lanes[j]] = [lanes[j], lanes[i]];
    }

    for (let i = 0; i < count; i++) {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "fish";
      el.setAttribute("aria-label", "Catch this fish to reveal a menu item");
      el.innerHTML = `<span class="fish-flip"><span class="fish-art">${FISH_ART[i]}</span></span><span class="fish-q" aria-hidden="true">?</span>`;
      layer.appendChild(el);
      fishes.push({
        id: i,          // which fish artwork this is
        food: i,        // which menu item it is hiding (re-dealt randomly)
        el: el,
        lane: lanes[i],
        scale: 0.88 + Math.random() * 0.26,
        speed: (40 + Math.random() * 55) * (reduceMotion ? 0.6 : 1),   // px / second
        dir: Math.random() < 0.5 ? 1 : -1,
        flip: el.firstChild, flipDir: 0,
        x: 0, y: 0, baseY: 0, w: 0, h: 0,
        bobAmp: 6 + Math.random() * 10,
        bobSpeed: 0.8 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        state: "swim"
      });
    }

    // Deal the menu items to the fish in a fresh random order
    function shuffleFoods() {
      const order = products.map((_, idx) => idx);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      fishes.forEach((f, i) => { f.food = order[i]; });
    }
    shuffleFoods();

    function place(f, ts) {
      f.y = f.baseY + Math.sin(ts / 1000 * f.bobSpeed + f.phase) * f.bobAmp;
      f.el.style.transform = `translate3d(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px, 0)`;
      if (f.flipDir !== f.dir) { f.flip.style.transform = `scaleX(${f.dir})`; f.flipDir = f.dir; }
    }

    function layout() {
      tankW = tank.clientWidth;
      tankH = tank.clientHeight;
      const base = tankW < 520 ? 86 : 112;
      const maxH = base * 1.14 * 70 / 120;
      const top = 14;
      const bottom = Math.max(top, tankH - FLOOR_H - maxH - 10);
      const step = count > 1 ? (bottom - top) / (count - 1) : 0;
      const now = performance.now();
      fishes.forEach(f => {
        const first = f.w === 0;
        f.w = base * f.scale;
        f.h = f.w * 70 / 120;
        f.el.style.width = f.w + "px";
        f.el.style.height = f.h + "px";
        f.baseY = top + f.lane * step;
        if (first) f.x = Math.random() * Math.max(1, tankW - f.w);
        else f.x = Math.min(f.x, Math.max(0, tankW - f.w));
        place(f, now);
      });
    }

    function tick(ts) {
      if (!running) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      for (let i = 0; i < fishes.length; i++) {
        const f = fishes[i];
        if (f.state !== "swim") continue;
        f.x += f.dir * f.speed * dt;
        const maxX = tankW - f.w;
        if (f.dir > 0 && f.x >= maxX) { f.x = maxX; f.dir = -1; }
        else if (f.dir < 0 && f.x <= 0) { f.x = 0; f.dir = 1; }
        place(f, ts);
      }
      rafId = requestAnimationFrame(tick);
    }

    // Only animate while the tank is on screen, the tab is active, and no popup covers it
    function syncLoop() {
      const should = visible && !document.hidden && !fishModal.classList.contains("open");
      if (should && !running) {
        running = true;
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(rafId);
      }
    }

    function catchFish(f) {
      if (busy || f.state !== "swim") return;
      busy = true;
      f.state = "caught";
      f.el.classList.add("caught");

      const ring = document.createElement("span");
      ring.className = "fish-catch-ring";
      ring.style.left = (f.x + f.w / 2) + "px";
      ring.style.top = (f.y + f.h / 2) + "px";
      ring.innerHTML = "<b>Gotcha!</b>";
      layer.appendChild(ring);
      setTimeout(() => ring.remove(), 900);

      // sparkle burst
      for (let k = 0; k < 10; k++) {
        const sp = document.createElement("span");
        const ang = (k / 10) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 50 + Math.random() * 40;
        sp.className = "fish-spark";
        sp.style.left = (f.x + f.w / 2) + "px";
        sp.style.top = (f.y + f.h / 2) + "px";
        sp.style.setProperty("--dx", Math.cos(ang) * dist + "px");
        sp.style.setProperty("--dy", Math.sin(ang) * dist + "px");
        layer.appendChild(sp);
        setTimeout(() => sp.remove(), 900);
      }

      setTimeout(() => openResult(f), 800);
    }

    function openResult(f) {
      const p = products[f.food];
      const category = p.card.querySelector(".food-category-tag")?.textContent.trim() || "";
      const desc = p.card.querySelector(".food-desc")?.textContent.trim() || "";
      f.el.classList.add("gone");
      resultBody.innerHTML = `
        <div class="fish-result-img">
          <img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.title)}">
          <span class="fish-result-badge">${FISH_ART[f.id]}</span>
        </div>
        <div class="fish-result-info">
          <div class="food-category-tag">${escapeHtml(category)}</div>
          <h3 class="food-title">${escapeHtml(p.title)}</h3>
          <p class="food-desc">${escapeHtml(desc)}</p>
          <div class="fish-result-price">${money(p.price)}</div>
          <div class="fish-result-actions">
            <button type="button" class="btn-coral-cta" data-fish-act="add"><i class="fa fa-cart-plus"></i> Add to Cart</button>
            <button type="button" class="btn-ocean-outline" data-fish-act="again"><i class="fa fa-refresh"></i> Catch Again</button>
          </div>
        </div>`;
      fishModal.classList.add("open");
      document.body.style.overflow = "hidden";
      syncLoop();
      resultBody.querySelector("[data-fish-act='add']")?.focus();
      fishModal._fish = f;
    }

    function closeResult() {
      if (!fishModal.classList.contains("open")) return;
      const f = fishModal._fish;
      fishModal._fish = null;
      fishModal.classList.remove("open");
      document.body.style.overflow = "";
      if (f) {
        // the caught fish swims back in from a side of the tank
        f.state = "swim";
        f.dir = Math.random() < 0.5 ? 1 : -1;
        f.x = f.dir > 0 ? -f.w : tankW;
        f.el.classList.remove("caught", "gone");
        place(f, performance.now());
        f.el.focus({ preventScroll: true });
      }
      shuffleFoods();   // every fish hides a different dish next time
      busy = false;
      syncLoop();
    }

      layer.addEventListener("pointerdown", function (e) {
      const el = e.target.closest(".fish");
      if (!el) return;
      e.preventDefault();
      const f = fishes.find(x => x.el === el);
      if (f) catchFish(f);
    });

    // Missed click -> little ripple in the water
    tank.addEventListener("click", function (e) {
      if (e.target.closest(".fish")) return;
      const rect = tank.getBoundingClientRect();
      const r = document.createElement("span");
      r.className = "fish-ripple";
      r.style.left = (e.clientX - rect.left) + "px";
      r.style.top = (e.clientY - rect.top) + "px";
      tank.appendChild(r);
      r.addEventListener("animationend", () => r.remove());
    });

    resultBody.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-fish-act]");
      if (!btn) return;
      if (btn.getAttribute("data-fish-act") === "add") {
        const f = fishModal._fish;
        if (!f) return;
        addToCart(f.food);
        showToast(`Added to cart: ${products[f.food].title}`);
        btn.innerHTML = '<i class="fa fa-check"></i> Added!';
      } else {
        closeResult();
      }
    });

    closeFishBtn?.addEventListener("click", closeResult);
    fishModal.addEventListener("click", function (e) {
      if (e.target === fishModal) closeResult();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeResult();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        syncLoop();
      }, { threshold: 0.05 }).observe(tank);
    }
    document.addEventListener("visibilitychange", syncLoop);
    if ("ResizeObserver" in window) new ResizeObserver(layout).observe(tank);
    else window.addEventListener("resize", layout);

    layout();
    syncLoop();
  }


  // -------------------------------------------------------------------------
  // 7. Dreamy ribbonfish (sidebar "Coupon Lucky Spin" button)
  //    The body is redrawn every frame as a travelling wave (head -> tail), so
  //    the fish swims on the spot while the button label stays readable.
  // -------------------------------------------------------------------------
  const RF = { X0: 8, X1: 294, YC: 40, H: 17, N: 56, PERIOD: 1.7 };

  function ribbonFishFrame(t) {
    const { X0, X1, YC, H, N, PERIOD } = RF;
    const W = X1 - X0;
    const TAU = Math.PI * 2;
    const r1 = n => Math.round(n * 10) / 10;

    // Centre line: tiny sway at the head, big sweep at the tail
    const yc = x => {
      const s = (x - X0) / W;
      return YC + (0.5 + 9 * Math.pow(s, 1.7)) * Math.sin(TAU * (s * 1.15 - t / PERIOD));
    };
    // Half thickness: rounded snout, full belly, long tapering ribbon tail
    const half = x => {
      if (x < 60) {
        const u = Math.min(1, Math.max(0, (x - X0) / 52));
        return H * Math.pow(Math.sin(u * Math.PI / 2), 0.8);
      }
      if (x < 170) return H;
      const v = (x - 170) / (X1 - 170);
      return H * Math.pow(1 - v, 1.3) + 0.5 * v;
    };

    const poly = a => "M" + a.map(p => r1(p[0]) + " " + r1(p[1])).join("L");
    const sample = (from, to, step, fn) => {
      const out = [];
      for (let x = from; x <= to + 0.01; x += step) out.push(fn(x));
      return out;
    };

    // Body outline, smoothed with quadratic mid-point curves
    const top = [], bot = [];
    for (let i = 0; i <= N; i++) {
      const x = X0 + (W * i) / N, y = yc(x), h = half(x);
      top.push([x, y - h]);
      bot.push([x, y + h]);
    }
    const pts = top.concat(bot.reverse().slice(0, -1));
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const pt = p => r1(p[0]) + " " + r1(p[1]);
    let body = "M" + pt(mid(pts[0], pts[1]));
    for (let i = 1; i <= pts.length; i++) {
      const p = pts[i % pts.length];
      body += "Q" + pt(p) + " " + pt(mid(p, pts[(i + 1) % pts.length]));
    }
    body += "Z";

    // Long rippling dorsal fin along the back (+ fin rays)
    const finBase = sample(48, 260, 5, x => [x, yc(x) - half(x) * 0.9]);
    const finEdge = sample(48, 260, 5, x => {
      const k = Math.pow(Math.max(0, Math.sin(Math.PI * (x - 48) / 212)), 0.85);
      const ripple = 0.8 + 0.2 * Math.sin(0.11 * x - (t * TAU * 1.5) / PERIOD);
      return [x, yc(x) - half(x) * 0.9 - 8 * k * ripple];
    });
    const fin = poly(finEdge) + "L" + finBase.slice().reverse().map(p => r1(p[0]) + " " + r1(p[1])).join("L") + "Z";
    let rays = "";
    for (let i = 1; i < finBase.length - 1; i += 2) {
      rays += "M" + pt(finBase[i]) + "L" + pt(finEdge[i]);
    }

    // Highlights that follow the body
    const back = poly(sample(34, 236, 6, x => [x, yc(x) - half(x) * 0.58]));
    const belly = poly(sample(40, 230, 6, x => [x, yc(x) + half(x) * 0.5]));

    // Head details
    const eyeX = 24, eyeY = yc(eyeX) - 2.5;
    const gx = 43;
    const gill = "M" + r1(gx) + " " + r1(yc(gx) - half(gx) * 0.7) +
      "Q" + r1(gx - 6) + " " + r1(yc(gx)) + " " + r1(gx) + " " + r1(yc(gx) + half(gx) * 0.8);
    const mouth = "M" + r1(9.5) + " " + r1(yc(10) + 1.5) +
      "Q15 " + r1(yc(15) + 4) + " 22 " + r1(yc(22) + 3.5);

    // Fluttering pectoral fin
    const py = yc(55) + 7;
    const flap = Math.sin((t * TAU * 3) / PERIOD);
    const tx = 80 + 3 * flap, ty = py + 15 + 3 * Math.sin((t * TAU * 3) / PERIOD + 1);
    const pec = "M55 " + r1(py) + "Q63 " + r1(py + 14) + " " + r1(tx) + " " + r1(ty) +
      "Q" + r1(tx - 8) + " " + r1(py + 2) + " 65 " + r1(py - 2) + "Z";

    // Moving pearl shimmer
    const sx = -50 + ((t % 3.8) / 3.8) * 400;

    return { body, fin, rays, back, belly, gill, mouth, pec, eyeX, eyeY, sx, textDy: (yc(128) - YC) * 0.8 };
  }

  function initRibbonFish() {
    const svg = document.getElementById("rfSvg");
    if (!svg) return;
    const setAll = (key, d) => svg.querySelectorAll('[data-rf="' + key + '"]').forEach(el => el.setAttribute("d", d));
    const eye = document.getElementById("rfEye");
    const label = document.getElementById("rfText");
    const shine = document.getElementById("rf-shine");

    function draw(t) {
      const f = ribbonFishFrame(t);
      setAll("body", f.body);
      setAll("fin", f.fin);
      setAll("rays", f.rays);
      setAll("back", f.back);
      setAll("belly", f.belly);
      setAll("gill", f.gill);
      setAll("mouth", f.mouth);
      setAll("pec", f.pec);
      eye.setAttribute("transform", "translate(" + f.eyeX + " " + f.eyeY.toFixed(1) + ")");
      label.setAttribute("y", (41 + f.textDy).toFixed(1));
      shine.setAttribute("x1", (f.sx - 45).toFixed(1));
      shine.setAttribute("x2", (f.sx + 45).toFixed(1));
    }

    let t = 0.35, last = 0, raf = 0, visible = true;
    draw(t);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function tick(now) {
      if (last) t += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw(t);
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      const run = visible && !document.hidden;
      if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        visible = entries[entries.length - 1].isIntersecting;
        sync();
      }).observe(svg);
    }
    sync();
  }

  // Initial triggers
  updateFoodDisplay();
  refreshCart();
  initSlotMachineDOM();
  initFishGame();
  initRibbonFish();
});
