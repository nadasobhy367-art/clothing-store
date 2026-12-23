/* خيوط — KHEYOUT storefront
   Vanilla JS: catalog rendering, filters, size pick, cart drawer, quick view, WhatsApp handoff. */
(function () {
  'use strict';

  var WA_NUMBER = '201000000000';
  var STORE_KEY = 'kheyout-cart-v1';

  function px(id) {
    return 'p-' + id + '.jpg';
  }
  function money(n) {
    return n.toLocaleString('en-US') + ' ج.م';
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var PRODUCTS = [
    {
      id: 'dress-sequin', name: 'فستان لمعة للسواريه', cat: 'حريمي', price: 2450, old: 3200,
      sizes: ['S', 'M', 'L'], img: 19895955,
      desc: 'فستان بحبات لمعة خفيفة على قماش مبطن، مناسب للأفراح والمناسبات. القصة واسعة من تحت وضيقة من الوسط، وطوله تحت الركبة.'
    },
    {
      id: 'dress-black', name: 'فستان أسود بقصة واسعة', cat: 'حريمي', price: 1190, old: null, tag: 'جديد',
      sizes: ['S', 'M', 'L', 'XL'], img: 19895958,
      desc: 'فستان سادة بقصة واسعة وأكمام قصيرة، قماشه مريح وبينفع للشغل والخروج. متاح بأربع مقاسات.'
    },
    {
      id: 'dress-print', name: 'فستان مطبوع بأكمام طويلة', cat: 'حريمي', price: 990, old: 1290,
      sizes: ['S', 'M', 'L'], img: 19895965,
      desc: 'فستان بطبع هادي وأكمام طويلة، طوله تحت الركبة، وجاهز يتلبس مع بوت أو سنيكرز.'
    },
    {
      id: 'dress-satin', name: 'فستان ساتان بحمالات رفيعة', cat: 'حريمي', price: 1450, old: null,
      sizes: ['S', 'M', 'L'], img: 35538618,
      desc: 'ساتان ناعم بلون أوف وايت، بقصة مريحة وحمالات رفيعة. مناسب للخطوبة والسواريهات الصغيرة.'
    },
    {
      id: 'set-wide', name: 'طقم بنطلون واسع وتوب شيفون', cat: 'حريمي', price: 1290, old: null, tag: 'جديد',
      sizes: ['S', 'M', 'L', 'XL'], img: 6046220,
      desc: 'طقم من قطعتين: بنطلون واسع بوسط مطاطي وتوب شيفون. مناسب للجامعة والشغل، وبيتلبس صيف وشتا.'
    },
    {
      id: 'knit-beige', name: 'بلوفر تريكو بيج', cat: 'حريمي', price: 780, old: null,
      sizes: ['M', 'L', 'XL'], img: 14377376,
      desc: 'تريكو دافي بملمس ناعم ولون بيج هادي. القصة واسعة شوية، وممكن يتلبس فوق قميص.'
    },
    {
      id: 'shirt-blue', name: 'قميص قطن أزرق فاتح', cat: 'رجالي', price: 540, old: null,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'], img: 9558723,
      desc: 'قميص قطن 100% بلون أزرق فاتح، قصّة كلاسيك وأكمام طويلة. بينفع للشغل والمناسبات.'
    },
    {
      id: 'shirt-white', name: 'قميص كلاسيك أبيض', cat: 'رجالي', price: 490, old: 620,
      sizes: ['S', 'M', 'L', 'XL'], img: 3735641,
      desc: 'قميص أبيض بقصة مستقيمة، قماشه سهل الكوي وبيمسك شكله مع الغسيل. أساسي في أي دولاب.'
    },
    {
      id: 'jeans-straight', name: 'بنطلون جينز مستقيم', cat: 'رجالي', price: 690, old: 850,
      sizes: ['30', '32', '34', '36', '38'], img: 33516577,
      desc: 'جينز دنيم متوسط السمك بقصة مستقيمة، بيتقلص بسيط بعد الغسلة الأولى فاختار مقاسك الطبيعي.'
    },
    {
      id: 'suit-set', name: 'طقم جاكيت وبنطلون كلاسيك', cat: 'رجالي', price: 1890, old: 2400,
      sizes: ['M', 'L', 'XL'], img: 14577586,
      desc: 'طقم من قطعتين بقماش مخلوط، مناسب للأفراح والمقابلات. الجاكيت مبطن من عند الكتف والبنطلون مستقيم.'
    },
    {
      id: 'kids-set', name: 'طقم أطفال 3 قطع', cat: 'أطفال', price: 450, old: null, tag: 'جديد',
      sizes: ['2-3', '4-5', '6-7', '8-9'], img: 38227511,
      desc: 'طقم من تلات قطع: توب وبنطلون وجاكيت خفيف. قطن مريح بيتحمل اللعب والغسيل المتكرر.'
    },
    {
      id: 'baby-set', name: 'بيبي سيت قطن 5 قطع', cat: 'أطفال', price: 390, old: null,
      sizes: ['0-3 شهور', '3-6 شهور', '6-9 شهور'], img: 3932934,
      desc: 'خمس قطع قطن 100% للبيبي: بودي وبنطلون وبافتة وشورت وجزمة صغيرة. خامة ناعمة على جلد البيبي.'
    },
    {
      id: 'baby-dress', name: 'فستان بيبي مطرز', cat: 'أطفال', price: 420, old: 520,
      sizes: ['6-9 شهور', '1-2 سنة', '2-3 سنة'], img: 7988714,
      desc: 'فستان قطن مطرز بتفاصيل صغيرة، مناسب للأعياد والزيارات. فيه أزرار من ورا لسهولة اللبس.'
    },
    {
      id: 'bag-cross', name: 'شنطة جلد كتف', cat: 'إكسسوارات', price: 1250, old: null,
      sizes: ['مقاس واحد'], img: 27204288,
      desc: 'شنطة جلد طبيعي بحزام كتف قابل للتعديل وجيب داخلي بسحاب. مقاسها وسط وبشيل الموبايل والمحفظة.'
    },
    {
      id: 'bag-tote', name: 'شنطة توت جلد', cat: 'إكسسوارات', price: 1100, old: 1350,
      sizes: ['مقاس واحد'], img: 26736140,
      desc: 'توت بسيط بمسكة قوية ومساحة كفاية للابتوب الصغير. جلد صناعي عالي الجودة وسهل التنضيف.'
    },
    {
      id: 'sneakers-white', name: 'سنيكرز أبيض', cat: 'إكسسوارات', price: 1390, old: null, tag: 'جديد',
      sizes: ['39', '40', '41', '42', '43'], img: 1461048,
      desc: 'سنيكرز أبيض بنعل مرن وخفيف، مناسب للمشي اليومي. المقاسات من 39 لـ 43.'
    }
  ];

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  var grid = document.getElementById('productGrid');
  var gridEmpty = document.getElementById('gridEmpty');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cartBtn = document.getElementById('cartBtn');
  var cartDrawer = document.getElementById('cartDrawer');
  var cartClose = document.getElementById('cartClose');
  var cartItemsEl = document.getElementById('cartItems');
  var cartEmpty = document.getElementById('cartEmpty');
  var cartFoot = document.getElementById('cartFoot');
  var cartTotal = document.getElementById('cartTotal');
  var cartCount = document.getElementById('cartCount');
  var cartCheckout = document.getElementById('cartCheckout');
  var scrim = document.getElementById('scrim');
  var quick = document.getElementById('quickView');
  var toastEl = document.getElementById('toast');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  var header = document.getElementById('siteHeader');

  var state = { cart: [], filter: 'all', quickId: null, quickSize: null, quickQty: 1, lastFocus: null };

  /* ---------- catalog ---------- */
  function discount(p) {
    return p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  }

  function cardHTML(p, i) {
    var badge = '';
    if (p.old) badge = '<span class="badge badge--sale">خصم ' + discount(p) + '%</span>';
    else if (p.tag) badge = '<span class="badge">' + esc(p.tag) + '</span>';

    var sizes = p.sizes.map(function (s) {
      return '<button class="size" type="button" data-size="' + esc(s) + '" aria-pressed="false">' + esc(s) + '</button>';
    }).join('');

    var price = '<strong>' + money(p.price) + '</strong>' + (p.old ? '<s>' + money(p.old) + '</s>' : '');

    return '' +
      '<article class="card" data-id="' + p.id + '" data-cat="' + esc(p.cat) + '" data-sale="' + (p.old ? '1' : '0') + '" style="--d:' + (i % 4) * 70 + 'ms">' +
        '<div class="card-media">' +
          '<img src="' + px(p.img) + '" alt="' + esc(p.name + ' — ' + p.cat) + '" width="600" height="750" loading="lazy" decoding="async">' +
          badge +
          '<button class="card-quick" type="button" data-quick="' + p.id + '">نظرة سريعة</button>' +
        '</div>' +
        '<div class="card-body">' +
          '<p class="card-cat">' + esc(p.cat) + '</p>' +
          '<h3 class="card-name">' + esc(p.name) + '</h3>' +
          '<div class="card-price">' + price + '</div>' +
          '<div class="sizes" role="group" aria-label="مقاسات ' + esc(p.name) + '">' + sizes + '</div>' +
          '<button class="card-add" type="button" data-add="' + p.id + '">أضف للسلة</button>' +
        '</div>' +
      '</article>';
  }

  function renderGrid() {
    grid.innerHTML = PRODUCTS.map(cardHTML).join('');
    applyFilter(state.filter, false);
  }

  function applyFilter(filter, scroll) {
    state.filter = filter;
    var shown = 0;
    Array.prototype.forEach.call(grid.children, function (card) {
      var ok = filter === 'all' ||
        (filter === 'sale' ? card.dataset.sale === '1' : card.dataset.cat === filter);
      card.hidden = !ok;
      if (ok) shown++;
    });
    gridEmpty.hidden = shown !== 0;
    chips.forEach(function (c) {
      var on = c.dataset.filter === filter;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (scroll) {
      document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------- cart ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.cart = parsed.filter(function (it) { return it && byId[it.id]; });
      }
    } catch (e) { /* ignore */ }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.cart)); } catch (e) { /* ignore */ }
  }
  function total() {
    return state.cart.reduce(function (sum, it) { return sum + byId[it.id].price * it.qty; }, 0);
  }
  function count() {
    return state.cart.reduce(function (sum, it) { return sum + it.qty; }, 0);
  }
  function keyOf(id, size) { return id + '::' + size; }

  function addToCart(id, size, qty) {
    var k = keyOf(id, size);
    var found = state.cart.filter(function (it) { return keyOf(it.id, it.size) === k; })[0];
    if (found) found.qty += qty;
    else state.cart.push({ id: id, size: size, qty: qty });
    save();
    renderCart();
  }

  function waLink() {
    var lines = ['مرحباً خيوط، عايز أطلب:'];
    state.cart.forEach(function (it, i) {
      var p = byId[it.id];
      lines.push((i + 1) + '. ' + p.name + ' — مقاس ' + it.size + ' × ' + it.qty + ' = ' + money(p.price * it.qty));
    });
    lines.push('الإجمالي: ' + money(total()));
    lines.push('الاسم: ');
    lines.push('العنوان: ');
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function renderCart() {
    var n = count();
    cartCount.textContent = n;
    cartCount.hidden = n === 0;

    if (!state.cart.length) {
      cartItemsEl.innerHTML = '';
      cartEmpty.hidden = false;
      cartFoot.hidden = true;
      return;
    }
    cartEmpty.hidden = true;
    cartFoot.hidden = false;

    cartItemsEl.innerHTML = state.cart.map(function (it) {
      var p = byId[it.id];
      var k = keyOf(it.id, it.size);
      return '' +
        '<li class="cart-item" data-key="' + esc(k) + '">' +
          '<img src="' + px(p.img) + '" alt="' + esc(p.name) + '" width="64" height="80" loading="lazy">' +
          '<div>' +
            '<p class="cart-item-name">' + esc(p.name) + '</p>' +
            '<p class="cart-item-meta">مقاس ' + esc(it.size) + '</p>' +
            '<p class="cart-item-price">' + money(p.price * it.qty) + '</p>' +
          '</div>' +
          '<div class="cart-item-side">' +
            '<div class="qty">' +
              '<button type="button" data-act="inc" aria-label="زيادة الكمية">+</button>' +
              '<span>' + it.qty + '</span>' +
              '<button type="button" data-act="dec" aria-label="تقليل الكمية">−</button>' +
            '</div>' +
            '<button class="cart-remove" type="button" data-act="remove">احذف</button>' +
          '</div>' +
        '</li>';
    }).join('');

    cartTotal.textContent = money(total());
    cartCheckout.href = waLink();
  }

  /* ---------- overlays ---------- */
  function lock(on) {
    document.body.classList.toggle('is-locked', on);
  }
  function showScrim(on) {
    if (on) {
      scrim.hidden = false;
      requestAnimationFrame(function () { scrim.classList.add('is-on'); });
    } else {
      scrim.classList.remove('is-on');
      setTimeout(function () { scrim.hidden = true; }, 320);
    }
  }
  function openCart() {
    state.lastFocus = document.activeElement;
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartBtn.setAttribute('aria-expanded', 'true');
    showScrim(true);
    lock(true);
    cartDrawer.focus({ preventScroll: true });
  }
  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBtn.setAttribute('aria-expanded', 'false');
    showScrim(false);
    lock(false);
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }
  function closeQuick() {
    quick.classList.remove('is-open');
    quick.setAttribute('aria-hidden', 'true');
    showScrim(false);
    lock(false);
  }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }

  /* ---------- quick view ---------- */
  function openQuick(id) {
    var p = byId[id];
    if (!p) return;
    state.quickId = id;
    state.quickSize = null;
    state.quickQty = 1;

    document.getElementById('quickImg').src = px(p.img);
    document.getElementById('quickImg').alt = p.name + ' — ' + p.cat;
    document.getElementById('quickCat').textContent = p.cat;
    document.getElementById('quickTitle').textContent = p.name;
    document.getElementById('quickPrice').textContent = money(p.price);
    var oldEl = document.getElementById('quickOld');
    oldEl.textContent = p.old ? money(p.old) : '';
    oldEl.hidden = !p.old;
    document.getElementById('quickDesc').textContent = p.desc;
    document.getElementById('quickQty').textContent = '1';

    var sizesEl = document.getElementById('quickSizes');
    sizesEl.innerHTML = p.sizes.map(function (s) {
      return '<button class="size" type="button" data-size="' + esc(s) + '" aria-pressed="false">' + esc(s) + '</button>';
    }).join('');
    sizesEl.classList.remove('is-hint');

    quick.classList.add('is-open');
    quick.setAttribute('aria-hidden', 'false');
    showScrim(true);
    lock(true);
    quick.focus({ preventScroll: true });
  }

  /* ---------- events ---------- */
  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.card');
    if (!card) return;
    var id = card.dataset.id;

    var sizeBtn = e.target.closest('.size');
    if (sizeBtn) {
      card.querySelectorAll('.size').forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      sizeBtn.classList.add('is-active');
      sizeBtn.setAttribute('aria-pressed', 'true');
      card.dataset.size = sizeBtn.dataset.size;
      return;
    }

    if (e.target.closest('.card-add')) {
      var size = card.dataset.size;
      if (!size) {
        var row = card.querySelector('.sizes');
        row.classList.remove('is-hint');
        void row.offsetWidth;
        row.classList.add('is-hint');
        toast('اختار المقاس الأول');
        return;
      }
      addToCart(id, size, 1);
      toast('أضفنا "' + byId[id].name + '" للسلة');
      return;
    }

    if (e.target.closest('.card-quick') || e.target.closest('.card-media img')) {
      openQuick(id);
    }
  });

  chips.forEach(function (c) {
    c.addEventListener('click', function () { applyFilter(c.dataset.filter, false); });
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-filter]');
    if (link && !link.classList.contains('chip')) {
      applyFilter(link.dataset.filter, false);
      if (nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    }
    if (e.target.closest('#offerCta')) {
      applyFilter('sale', false);
    }
  });

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  document.getElementById('cartContinue').addEventListener('click', closeCart);
  document.getElementById('cartBrowse').addEventListener('click', function () {
    closeCart();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });

  cartItemsEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var row = e.target.closest('.cart-item');
    var key = row.dataset.key;
    var item = state.cart.filter(function (it) { return keyOf(it.id, it.size) === key; })[0];
    if (!item) return;
    var act = btn.dataset.act;
    if (act === 'inc') item.qty += 1;
    if (act === 'dec') item.qty -= 1;
    if (act === 'remove') item.qty = 0;
    if (item.qty <= 0) {
      state.cart = state.cart.filter(function (it) { return keyOf(it.id, it.size) !== key; });
    }
    save();
    renderCart();
  });

  document.getElementById('quickClose').addEventListener('click', closeQuick);
  document.getElementById('quickSizes').addEventListener('click', function (e) {
    var b = e.target.closest('.size');
    if (!b) return;
    this.querySelectorAll('.size').forEach(function (x) {
      x.classList.remove('is-active');
      x.setAttribute('aria-pressed', 'false');
    });
    b.classList.add('is-active');
    b.setAttribute('aria-pressed', 'true');
    state.quickSize = b.dataset.size;
    this.classList.remove('is-hint');
  });

  document.querySelector('.quick-qty').addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (!b) return;
    state.quickQty = Math.max(1, Math.min(9, state.quickQty + Number(b.dataset.step)));
    document.getElementById('quickQty').textContent = state.quickQty;
  });

  document.getElementById('quickAdd').addEventListener('click', function () {
    if (!state.quickSize) {
      var row = document.getElementById('quickSizes');
      row.classList.remove('is-hint');
      void row.offsetWidth;
      row.classList.add('is-hint');
      toast('اختار المقاس الأول');
      return;
    }
    addToCart(state.quickId, state.quickSize, state.quickQty);
    toast('أضفنا "' + byId[state.quickId].name + '" للسلة');
    closeQuick();
  });

  scrim.addEventListener('click', function () {
    if (quick.classList.contains('is-open')) closeQuick();
    else if (cartDrawer.classList.contains('is-open')) closeCart();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (quick.classList.contains('is-open')) closeQuick();
    else if (cartDrawer.classList.contains('is-open')) closeCart();
    else if (nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    });
  }, { passive: true });

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- boot ---------- */
  load();
  renderGrid();
  renderCart();
  initReveal();
})();
