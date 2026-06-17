/* ====================================================================
   Это-Авто — логика страницы
   ==================================================================== */
(function () {
  'use strict';

  /* ---------- Данные: услуги и ориентировочные цены ---------- */
  var SERVICES = [
    { name: 'Замена масел',            desc: 'Моторное масло и масляный фильтр. Подбор и продажа масел.', price: 'от 500 ₽' },
    { name: 'Замена технических жидкостей', desc: 'Антифриз, тормозная жидкость, жидкость ГУР и др.',     price: 'от 600 ₽' },
    { name: 'Шиномонтаж и балансировка', desc: 'Сезонная переобувка, балансировка колёс.',                price: 'от 800 ₽' },
    { name: 'Дошиповка шин',           desc: 'Восстановление и установка новых шипов.',                   price: 'от 1 200 ₽' },
    { name: 'Слесарный ремонт',        desc: 'Широкий спектр слесарных работ любой сложности.',           price: 'от 700 ₽' },
    { name: 'Сварочные работы',        desc: 'Сварочные работы (не кузовные).',                           price: 'от 1 000 ₽' },
    { name: 'Ремонт подвески',         desc: 'Диагностика и ремонт ходовой части.',                       price: 'от 1 500 ₽' },
    { name: 'Ремонт выхлопной системы',desc: 'Глушители, резонаторы, катализаторы, трубы.',               price: 'от 1 000 ₽' },
    { name: 'Заправка кондиционеров',  desc: 'Диагностика, заправка и обслуживание автокондиционеров.',   price: 'от 1 500 ₽' },
    { name: 'Установка сигнализаций',  desc: 'Автосигнализации и дополнительное оборудование.',           price: 'от 2 500 ₽' },
    { name: 'Автозапчасти и масла',    desc: 'В наличии и на заказ. Доставка со склада от 1 часа.',        price: 'по запросу' }
  ];

  /* ---------- Данные: марки и модели авто ---------- */
  var CAR_DATA = {
    'Lada (ВАЗ)': ['Granta', 'Vesta', 'Largus', 'Niva / 4x4', 'Kalina', 'Priora', 'XRAY'],
    'Toyota':     ['Camry', 'Corolla', 'RAV4', 'Land Cruiser', 'Prado', 'Avensis', 'Highlander'],
    'Kia':        ['Rio', 'Sportage', 'Ceed', 'Sorento', 'Optima', 'Soul', 'Cerato'],
    'Hyundai':    ['Solaris', 'Creta', 'Tucson', 'Santa Fe', 'Elantra', 'Accent', 'Getz'],
    'Volkswagen': ['Polo', 'Golf', 'Passat', 'Tiguan', 'Jetta', 'Touareg'],
    'Renault':    ['Logan', 'Sandero', 'Duster', 'Kaptur', 'Megane', 'Arkana'],
    'Nissan':     ['Almera', 'Qashqai', 'X-Trail', 'Juke', 'Note', 'Teana'],
    'Skoda':      ['Octavia', 'Rapid', 'Kodiaq', 'Superb', 'Fabia', 'Karoq'],
    'Ford':       ['Focus', 'Mondeo', 'Kuga', 'Fiesta', 'Explorer', 'Transit'],
    'Chevrolet':  ['Cruze', 'Aveo', 'Lacetti', 'Niva', 'Captiva', 'Cobalt'],
    'BMW':        ['3 серия', '5 серия', 'X3', 'X5', '1 серия', '7 серия'],
    'Mercedes-Benz': ['C-класс', 'E-класс', 'GLC', 'GLE', 'A-класс', 'Sprinter'],
    'Mazda':      ['3', '6', 'CX-5', 'CX-7', 'CX-9'],
    'Mitsubishi': ['Lancer', 'Outlander', 'ASX', 'Pajero', 'L200'],
    'Honda':      ['Civic', 'CR-V', 'Accord', 'Fit', 'Pilot'],
    'Audi':       ['A4', 'A6', 'Q5', 'Q7', 'A3'],
    'Geely':      ['Coolray', 'Atlas', 'Tugella', 'Monjaro', 'Emgrand'],
    'Chery':      ['Tiggo 4', 'Tiggo 7 Pro', 'Tiggo 8 Pro', 'Arrizo 8']
  };

  var CUSTOM = '__custom__';

  /* ---------- Рендер карточек услуг ---------- */
  var grid = document.getElementById('servicesGrid');
  if (grid) {
    var html = '';
    SERVICES.forEach(function (s) {
      html +=
        '<article class="service-card">' +
          '<h3 class="service-card__title">' + s.name + '</h3>' +
          '<p class="service-card__desc">' + s.desc + '</p>' +
          '<div class="service-card__price">' +
            (s.price.indexOf('от') === 0 ? '<small>от</small> ' + s.price.replace('от ', '') : s.price) +
          '</div>' +
          '<a href="#booking" class="service-card__btn" data-service="' + s.name + '">Записаться →</a>' +
        '</article>';
    });
    grid.innerHTML = html;
  }

  /* ---------- Заполнение выпадающего списка услуг в форме ---------- */
  var serviceSelect = document.getElementById('service');
  if (serviceSelect) {
    var opt = document.createElement('option');
    opt.value = ''; opt.textContent = 'Выберите услугу'; opt.disabled = true; opt.selected = true;
    serviceSelect.appendChild(opt);
    SERVICES.forEach(function (s) {
      var o = document.createElement('option');
      o.value = s.name; o.textContent = s.name;
      serviceSelect.appendChild(o);
    });
    var oOther = document.createElement('option');
    oOther.value = 'Другое'; oOther.textContent = 'Другое / не уверен';
    serviceSelect.appendChild(oOther);
  }

  /* ---------- Марки и модели ---------- */
  var brandSelect  = document.getElementById('brand');
  var modelSelect  = document.getElementById('model');
  var brandCustom  = document.getElementById('brandCustom');
  var modelCustom  = document.getElementById('modelCustom');

  function addOption(select, value, text) {
    var o = document.createElement('option');
    o.value = value; o.textContent = text;
    select.appendChild(o);
  }

  if (brandSelect) {
    Object.keys(CAR_DATA).forEach(function (brand) {
      addOption(brandSelect, brand, brand);
    });
    addOption(brandSelect, CUSTOM, 'Другая марка (ввести вручную)');

    brandSelect.addEventListener('change', function () {
      var val = brandSelect.value;

      // Ручной ввод марки
      if (val === CUSTOM) {
        brandCustom.hidden = false;
        brandCustom.focus();
      } else {
        brandCustom.hidden = true;
        brandCustom.value = '';
      }

      // Перестроить список моделей
      modelSelect.innerHTML = '';
      modelCustom.hidden = true;
      modelCustom.value = '';

      if (val === CUSTOM) {
        // Для произвольной марки — сразу ручной ввод модели
        addOption(modelSelect, '', 'Введите модель вручную');
        modelSelect.disabled = true;
        modelCustom.hidden = false;
      } else if (CAR_DATA[val]) {
        modelSelect.disabled = false;
        addOption(modelSelect, '', 'Выберите модель');
        modelSelect.firstChild.disabled = true;
        modelSelect.firstChild.selected = true;
        CAR_DATA[val].forEach(function (m) { addOption(modelSelect, m, m); });
        addOption(modelSelect, CUSTOM, 'Другая модель (ввести вручную)');
      }
    });
  }

  if (modelSelect) {
    modelSelect.addEventListener('change', function () {
      if (modelSelect.value === CUSTOM) {
        modelCustom.hidden = false;
        modelCustom.focus();
      } else {
        modelCustom.hidden = true;
        modelCustom.value = '';
      }
    });
  }

  /* ---------- Клик по «Записаться» в карточке услуги ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.service-card__btn');
    if (btn && serviceSelect) {
      var name = btn.getAttribute('data-service');
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === name) { serviceSelect.selectedIndex = i; break; }
      }
    }
  });

  /* ---------- Маска телефона (простая) ---------- */
  var phone = document.getElementById('phone');
  if (phone) {
    phone.addEventListener('input', function () {
      var digits = phone.value.replace(/\D/g, '');
      if (digits[0] === '8') digits = '7' + digits.slice(1);
      if (digits[0] !== '7') digits = '7' + digits;
      digits = digits.slice(0, 11);
      var out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 7) out += '-' + digits.slice(7, 9);
      if (digits.length >= 9) out += '-' + digits.slice(9, 11);
      phone.value = out;
    });
  }

  /* ---------- Отправка формы (заглушка) ---------- */
  var form = document.getElementById('bookingForm');
  var success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      // Собираем заявку (в реальном проекте — отправка менеджеру)
      var data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        service: serviceSelect ? serviceSelect.value : '',
        brand: brandSelect.value === CUSTOM ? brandCustom.value.trim() : brandSelect.value,
        model: modelSelect.value === CUSTOM || brandSelect.value === CUSTOM
                 ? modelCustom.value.trim() : modelSelect.value,
        comment: form.comment.value.trim()
      };
      console.log('Новая заявка (заглушка):', data);

      success.hidden = false;
      form.querySelector('button[type="submit"]').disabled = true;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });

      setTimeout(function () {
        form.reset();
        if (modelSelect) { modelSelect.disabled = true; modelSelect.innerHTML = '<option value="" disabled selected>Сначала выберите марку</option>'; }
        if (brandCustom) brandCustom.hidden = true;
        if (modelCustom) modelCustom.hidden = true;
        form.querySelector('button[type="submit"]').disabled = false;
      }, 600);
    });
  }

  /* ---------- Бургер-меню ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.classList.contains('nav__link')) {
        nav.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Анимация появления при прокрутке ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Год в подвале ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
