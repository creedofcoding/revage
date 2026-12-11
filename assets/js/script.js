"use strict";

document.addEventListener("DOMContentLoaded", () => {
    /* ==================================================
       ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
       ================================================== */

    const $ = (id) => document.getElementById(id);

    const $$ = (selector) => document.querySelectorAll(selector);

    const fmt = new Intl.NumberFormat("ru-RU", {
        maximumFractionDigits: 2,
    });

    const money = (value) => fmt.format(value) + " ₽";

    const unitStr = (value) => value.toFixed(2).replace(".", ",") + " ₽";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ==================================================
       ДАННЫЕ ПРИВИЛЕГИЙ
       ================================================== */

    const PRIVILEGES = [
        {
            name: "VIP",
            tag: "УЧЕНИК МАГА",
            price: 149,
            period: "Навсегда",
            duration: "forever",
            tier: "tier-slate",
            image: "sword.png",
            perks: ["Префикс [VIP] в чате", "Стартовый набор /kit vip", "3 точки дома /sethome"],
        },
        {
            name: "VIP+",
            tag: "ВОИТЕЛЬ",
            price: 299,
            period: "Навсегда",
            duration: "forever",
            tier: "tier-orange",
            image: "book.png",
            perks: ["Все возможности VIP", "Вход на полный сервер", "Команды /workbench и /hat"],
        },
        {
            name: "MVP",
            tag: "ЗАКЛИНАТЕЛЬ",
            price: 599,
            period: "Навсегда",
            duration: "forever",
            tier: "tier-emerald",
            image: "shield.png",
            perks: ["Все возможности VIP+", "Режим полёта /fly в лобби", "Сохранение опыта при смерти"],
        },
        {
            name: "MVP+",
            tag: "АРХИМАГ",
            price: 999,
            period: "Навсегда",
            duration: "forever",
            tier: "tier-purple",
            image: "potion.png",
            perks: ["Все возможности MVP", "Партиклы и питомцы в лобби", "Приоритетная поддержка"],
        },
        {
            name: "Revage+",
            tag: "АЛХИМИК",
            price: 399,
            period: "На 30 дней",
            duration: "30days",
            tier: "tier-cyan",
            image: "gem.png",
            perks: ["Множитель монет x2", "Доступ к боевому пропуску", "Эффект при входе на сервер"],
        },
        {
            name: "SPONSOR",
            tag: "ВЕРХОВНЫЙ МАГ",
            price: 2999,
            period: "Навсегда",
            duration: "forever",
            tier: "tier-gold",
            image: "crown.png",
            perks: ["Свой префикс /prefix", "Глобальные бустеры", "Закрытый чат с командой"],
        },
    ];

    /* ==================================================
       ДАННЫЕ УСЛУГ
       ================================================== */

    const SERVICES = [
        {
            name: "Разбан",
            price: 479,
            period: "Один раз в месяц",
            limit: "1 раз / месяц",
            image: "hammer.png",
            description: "Снимает активную блокировку с аккаунта. " + "Доступно один раз в месяц.",
            button: "Купить разбан",
        },
        {
            name: "Размут",
            price: 199,
            period: "Один раз в неделю",
            limit: "1 раз / неделю",
            image: "mic.png",
            description: "Снимает блокировку чата. " + "Доступно один раз в неделю.",
            button: "Купить размут",
        },
    ];

    /* ==================================================
       ФОРМИРОВАНИЕ КАРТОЧЕК ПРИВИЛЕГИЙ
       ================================================== */

    function renderPrivileges() {
        const grid = $("privilegesGrid");

        grid.innerHTML = PRIVILEGES.map((item, index) => {
            const perks = item.perks
                .map(
                    (perk) => `
                <li>
                    <i class="bi bi-check-circle-fill"></i>
                    <span>${perk}</span>
                </li>
            `,
                )
                .join("");

            const buttonText = item.duration === "30days" ? "Купить на 30 дней" : "Купить привилегию";

            return `
                <div class="col privilege-col"
                     data-duration="${item.duration}">

                    <article class="card priv-card
                                    ${item.tier} h-100 reveal"
                             data-index="${index}">

                        <div class="priv-glow"></div>

                        <div class="priv-head">

                            <span class="priv-tag">
                                ${item.tag}
                            </span>

                            <span class="priv-price">
                                ${money(item.price)}
                            </span>

                        </div>

                        <h3 class="priv-name">
                            ${item.name}
                        </h3>

                        <div class="priv-visual">

                            <img src="assets/img/${item.image}"
                                 alt="${item.name}"
                                 loading="lazy">

                        </div>

                        <ul class="priv-features">
                            ${perks}
                        </ul>

                        <button class="btn primary-button
                                       w-100 open-modal-btn"
                                type="button">

                            <i class="bi bi-cart3"></i>
                            ${buttonText}

                        </button>

                    </article>

                </div>
            `;
        }).join("");
    }

    /* ==================================================
       ФОРМИРОВАНИЕ КАРТОЧЕК УСЛУГ
       ================================================== */

    function renderServices() {
        const grid = $("servicesGrid");

        grid.innerHTML = SERVICES.map(
            (item, index) => `

            <div class="col">

                <article class="card service-card h-100 reveal"
                         data-index="${index}">

                    <div class="d-flex align-items-center gap-3 mb-3">

                        <img class="service-icon"
                             src="assets/img/${item.image}"
                             alt="${item.name}"
                             loading="lazy">

                        <div class="service-info">

                            <h3>${item.name}</h3>

                            <p>${item.description}</p>

                            <div class="service-meta">

                                <strong>
                                    ${money(item.price)}
                                </strong>

                                <span>${item.limit}</span>

                            </div>

                        </div>

                    </div>

                    <button class="btn primary-button
                                   w-100 mt-auto open-modal-btn"
                            type="button">

                        <i class="bi bi-cart3"></i>
                        ${item.button}

                    </button>

                </article>

            </div>

        `,
        ).join("");
    }

    renderPrivileges();
    renderServices();

    /* ==================================================
       SPOTLIGHT — СВЕЧЕНИЕ КАРТОЧЕК ПРИВИЛЕГИЙ
       ================================================== */

    function initPrivilegeSpotlight() {
        if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            return;
        }

        const cards = $$(".priv-card");

        cards.forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty("--mouse-x", `${x}px`);

                card.style.setProperty("--mouse-y", `${y}px`);
            });
        });
    }

    initPrivilegeSpotlight();

    /* ==================================================
       ТЕМА
       ================================================== */

    const themeToggle = $("themeToggle");
    const themeIcon = $("themeIcon");
    const themeLabel = $("themeLabel");

    function applyTheme(isDark) {
        const theme = isDark ? "dark" : "light";

        document.documentElement.setAttribute("data-bs-theme", theme);

        themeIcon.className = isDark ? "bi bi-sun" : "bi bi-moon-stars";

        themeLabel.textContent = isDark ? "Светлая тема" : "Тёмная тема";

        themeToggle.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");

        try {
            localStorage.setItem("revage-theme", theme);
        } catch (error) {
            console.warn("Не удалось сохранить тему.", error);
        }
    }

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("revage-theme");
    } catch (error) {
        console.warn("Не удалось загрузить тему.", error);
    }

    applyTheme(savedTheme !== "light");

    themeToggle.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-bs-theme") === "dark";

        applyTheme(!isDark);
    });

    /* ==================================================
       МОБИЛЬНАЯ НАВИГАЦИЯ
       ================================================== */

    const mainNavbar = $("mainNavbar");

    const navbarCollapse = bootstrap.Collapse.getOrCreateInstance(mainNavbar, {
        toggle: false,
    });

    $$("#mainNavbar .nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            const href = link.getAttribute("href");

            if (href && href.startsWith("#") && href.length > 1) {
                $$("#mainNavbar .nav-link").forEach((item) => {
                    item.classList.remove("active");
                });

                link.classList.add("active");
            }

            if (window.innerWidth < 1200 && mainNavbar.classList.contains("show")) {
                navbarCollapse.hide();
            }
        });
    });

    /* ==================================================
       УВЕДОМЛЕНИЯ BOOTSTRAP
       ================================================== */

    const toastElement = $("toast");

    const toast = bootstrap.Toast.getOrCreateInstance(toastElement, {
        delay: 2800,
        autohide: true,
    });

    function showToast(text) {
        $("toastMessage").textContent = text;

        toast.show();
    }

    /* ==================================================
       КОПИРОВАНИЕ IP
       ================================================== */

    $("copyIpBtn").addEventListener("click", async () => {
        const ip = $("copyIpBtn").dataset.ip || "mc.revage.net";

        try {
            if (!navigator.clipboard) {
                throw new Error("Clipboard API недоступен");
            }

            await navigator.clipboard.writeText(ip);

            showToast(`IP сервера скопирован: ${ip}`);
        } catch (error) {
            const textarea = document.createElement("textarea");

            textarea.value = ip;

            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            textarea.style.left = "-9999px";

            document.body.appendChild(textarea);

            textarea.select();

            let copied = false;

            try {
                copied = document.execCommand("copy");
            } catch (copyError) {
                copied = false;
            }

            textarea.remove();

            if (copied) {
                showToast(`IP сервера скопирован: ${ip}`);
            } else {
                showToast(`IP сервера: ${ip}`);
            }
        }
    });

    /* ==================================================
       ФИЛЬТРАЦИЯ ПРИВИЛЕГИЙ
       ================================================== */

    const filterButtons = $$(".tag-chip");
    const privilegeColumns = $$(".privilege-col");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((item) => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            privilegeColumns.forEach((column) => {
                const matches = filter === "all" || column.dataset.duration === filter;

                column.classList.toggle("d-none", !matches);
            });
        });
    });

    /* ==================================================
       АНИМАЦИЯ ПОЯВЛЕНИЯ
       ================================================== */

    const revealElements = $$(".reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);
                });
            },
            {
                threshold: 0.08,
            },
        );

        revealElements.forEach((element) => {
            element.classList.add("reveal-pending");

            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    /* ==================================================
       АНИМАЦИЯ СЧЁТЧИКОВ
       ================================================== */

    function countUp(element, target, decimals = 0, duration = 1200) {
        if (!element) {
            return;
        }

        if (reducedMotion) {
            element.textContent = target.toFixed(decimals);

            return;
        }

        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);

            const eased = 1 - Math.pow(1 - progress, 3);

            element.textContent = (target * eased).toFixed(decimals);

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        }

        requestAnimationFrame(tick);
    }

    const statElements = $$("[data-count]");

    function animateStat(element) {
        countUp(element, Number(element.dataset.count), Number(element.dataset.decimals || 0));
    }

    if ("IntersectionObserver" in window && !reducedMotion) {
        const statObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    animateStat(entry.target);

                    statObserver.unobserve(entry.target);
                });
            },
            {
                threshold: 0.3,
            },
        );

        statElements.forEach((element) => {
            statObserver.observe(element);
        });
    } else {
        statElements.forEach(animateStat);
    }

    /* ==================================================
   ДИАГРАММА ОНЛАЙНА
   ================================================== */

    const ONLINE_DATA = [420, 380, 350, 300, 285, 262, 310, 470, 640, 780, 890, 980, 1050, 1120, 1180, 1210, 1290, 1350, 1420, 1310, 1150, 900, 700, 520];

    const SERVER_SLOTS = 1000;

    const chart = $("onlineChart");

    const nowHour = new Date().getHours();

    const chartMax = Math.max(SERVER_SLOTS, ...ONLINE_DATA);

    /* Формирование столбцов диаграммы */

    ONLINE_DATA.forEach((value, index) => {
        const column = document.createElement("div");

        column.className = "chart-col";

        if (index === nowHour) {
            column.classList.add("current");
        }

        const bar = document.createElement("div");

        bar.className = "chart-bar";
        bar.dataset.value = value;

        const time = String(index).padStart(2, "0") + ":00";

        bar.setAttribute("aria-label", `${time} — ${fmt.format(value)} игроков`);

        bar.setAttribute("tabindex", "0");

        column.appendChild(bar);
        chart.appendChild(column);

        /* Кастомная подсказка над столбцом */

        new bootstrap.Tooltip(bar, {
            html: true,

            title: `
            <div class="online-tooltip-content">

                <div class="online-tooltip-time">

                    <i class="bi bi-clock"></i>
                    <span>${time}</span>

                </div>

                <div class="online-tooltip-players">

                    <i class="bi bi-people-fill"></i>

                    <strong>${fmt.format(value)}</strong>

                    <span>игроков</span>

                </div>

            </div>
        `,

            placement: "top",

            fallbackPlacements: ["top"],

            customClass: "online-tooltip",

            trigger: "hover focus",

            container: "body",

            boundary: "viewport",

            animation: true,

            offset: [0, 8],

            delay: {
                show: 80,
                hide: 50,
            },
        });
    });

    /* Анимация столбцов */

    function animateChart() {
        chart.querySelectorAll(".chart-bar").forEach((bar, index) => {
            const height = (Number(bar.dataset.value) / chartMax) * 100;

            if (reducedMotion) {
                bar.style.height = height + "%";

                return;
            }

            setTimeout(() => {
                bar.style.height = height + "%";
            }, index * 35);
        });
    }

    /* Запуск анимации при появлении диаграммы */

    if ("IntersectionObserver" in window && !reducedMotion) {
        const chartObserver = new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting) {
                    return;
                }

                animateChart();

                chartObserver.disconnect();
            },
            {
                threshold: 0.2,
            },
        );

        chartObserver.observe(chart);
    } else {
        animateChart();
    }

    /* Отображение текущего онлайна */

    const currentOnline = ONLINE_DATA[nowHour];

    countUp($("liveOnline"), currentOnline, 0, 1400);

    $("livePercent").textContent = Math.round((currentOnline / SERVER_SLOTS) * 100) + "% слотов занято";

    $("heroOnline").textContent = `${currentOnline} / ${SERVER_SLOTS}`;

    /* ==================================================
       ВАЛЮТА И КУРСЫ
       ================================================== */

    const DUST_RATE = 1.1;

    function rubaxUnit(qty) {
        if (qty <= 1000) {
            return 1;
        }

        if (qty <= 3000) {
            return 0.7;
        }

        return 0.5;
    }

    const currencyControllers = {};

    function bindCurrency(kind, unitFn, tierText) {
        const slider = $(kind + "Slider");
        const input = $(kind + "Amount");
        const total = $(kind + "Total");
        const tier = $(kind + "Tier");

        const min = Number(slider.min);
        const max = Number(slider.max);
        const step = Number(slider.step) || 1;

        function normalize(value) {
            let qty = Number(value);

            if (String(value).trim() === "" || !Number.isFinite(qty)) {
                qty = min;
            }

            qty = Math.max(min, Math.min(max, qty));

            qty = min + Math.round((qty - min) / step) * step;

            return Math.max(min, Math.min(max, qty));
        }

        function update(value, syncInput = true) {
            const qty = normalize(value);

            slider.value = qty;

            if (syncInput) {
                input.value = qty;
            }

            const unit = unitFn(qty);

            total.textContent = money(qty * unit);

            tier.textContent = `Курс: ${tierText} = ${unitStr(unit)}`;

            const fill = ((qty - min) / (max - min)) * 100;

            slider.style.setProperty("--fill", fill + "%");

            return qty;
        }

        slider.addEventListener("input", () => {
            update(slider.value);
        });

        input.addEventListener("input", () => {
            if (input.value !== "") {
                update(input.value, false);
            }
        });

        input.addEventListener("change", () => {
            update(input.value);
        });

        input.addEventListener("blur", () => {
            update(input.value);
        });

        currencyControllers[kind] = {
            getQuantity() {
                return update(input.value);
            },

            getUnit(qty) {
                return unitFn(qty);
            },
        };

        update(input.value);
    }

    bindCurrency("dust", () => DUST_RATE, "1 пыль");

    bindCurrency("rubax", rubaxUnit, "1 рубакс");

    /* ==================================================
       МОДАЛЬНОЕ ОКНО ПОКУПКИ
       ================================================== */

    const modalElement = $("purchaseModal");

    const purchaseModal = bootstrap.Modal.getOrCreateInstance(modalElement, {
        keyboard: true,
        backdrop: true,
    });

    const purchaseForm = $("purchaseForm");

    const modalTitle = $("modalTitle");
    const modalSubtitle = $("modalSubtitle");
    const modalPerks = $("modalPerks");
    const modalIconImg = $("modalIconImg");

    const orderQtyLine = $("orderQtyLine");
    const modalQty = $("modalQty");

    const orderUnitLine = $("orderUnitLine");
    const orderUnitLabel = $("orderUnitLabel");
    const modalUnit = $("modalUnit");

    const discountRow = $("discountRow");
    const discountLabel = $("discountLabel");
    const modalDiscount = $("modalDiscount");

    const modalPrice = $("modalPrice");

    const playerNick = $("playerNick");
    const promoInput = $("promoInput");
    const promoMsg = $("promoMsg");

    const PROMO_CODES = {
        REVAGE30: 0.3,
    };

    let discount = 0;

    let order = null;

    let lastPurchaseButton = null;

    /* ==================================================
       РАСЧЁТ СТОИМОСТИ
       ================================================== */

    function orderTotal() {
        if (!order) {
            return {
                raw: 0,
                total: 0,
            };
        }

        const raw = Math.round(order.unit * order.qty * 100) / 100;

        const total = Math.round(raw * (1 - discount) * 100) / 100;

        return {
            raw,
            total,
        };
    }

    /* ==================================================
       ОБНОВЛЕНИЕ МОДАЛЬНОГО ОКНА
       ================================================== */

    function renderModal() {
        if (!order) {
            return;
        }

        const isCurrency = order.type === "currency";

        orderQtyLine.classList.toggle("d-none", !isCurrency);

        orderUnitLine.classList.remove("d-none");

        if (isCurrency) {
            const tail = order.kind === "dust" ? " пыли" : " рубаксов";

            modalQty.textContent = fmt.format(order.qty) + tail;

            orderUnitLabel.textContent = "Курс";

            modalUnit.textContent = unitStr(order.unit) + " за единицу";
        } else {
            orderUnitLabel.textContent = "Срок";

            modalUnit.textContent = order.period;
        }

        const { raw, total } = orderTotal();

        discountRow.classList.toggle("d-none", discount <= 0);

        if (discount > 0) {
            discountLabel.textContent = `Скидка (${Math.round(discount * 100)}%)`;

            modalDiscount.textContent = "−" + money(raw - total);
        }

        modalPrice.textContent = money(total);
    }

    /* ==================================================
       СБРОС СОСТОЯНИЯ ПОКУПКИ
       ================================================== */

    function resetPurchase() {
        discount = 0;

        promoInput.value = "";

        promoMsg.textContent = "";
        promoMsg.className = "promo-msg mt-2";

        playerNick.classList.remove("is-invalid");

        modalPerks.replaceChildren();

        modalPerks.classList.add("d-none");
    }

    /* ==================================================
       ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
       ================================================== */

    document.addEventListener("click", (event) => {
        const button = event.target.closest(".open-modal-btn");

        if (!button) {
            return;
        }

        const card = button.closest(".priv-card, .currency-card, .service-card");

        if (!card) {
            return;
        }

        lastPurchaseButton = button;

        resetPurchase();

        /* Покупка валюты */

        if (card.classList.contains("currency-card")) {
            const kind = card.dataset.kind;

            const controller = currencyControllers[kind];

            const qty = controller.getQuantity();

            order = {
                type: "currency",
                kind: kind,

                name: kind === "dust" ? "Магическая пыль" : "Рубаксы",

                qty: qty,
                unit: controller.getUnit(qty),
                period: "",
            };

            modalTitle.textContent = "Покупка: " + order.name;

            modalSubtitle.textContent = "Укажи никнейм — валюта зачислится " + "автоматически в течение 1 минуты после оплаты.";
        } else if (card.classList.contains("service-card")) {
            /* Покупка услуги */
            const item = SERVICES[Number(card.dataset.index)];

            order = {
                type: "service",
                name: item.name,
                unit: item.price,
                qty: 1,
                period: item.period,
            };

            modalTitle.textContent = "Покупка: " + order.name;

            modalSubtitle.textContent = order.period + ". Услуга применяется мгновенно после оплаты.";
        } else {
            /* Покупка привилегии */
            const item = PRIVILEGES[Number(card.dataset.index)];

            order = {
                type: "priv",
                name: item.name,
                unit: item.price,
                qty: 1,
                period: item.period,
            };

            modalTitle.textContent = "Покупка " + order.name;

            modalSubtitle.textContent = "Укажи свой игровой никнейм — привилегия " + "выдастся автоматически в течение 1 минуты " + "после оплаты.";

            item.perks.forEach((perk) => {
                const li = document.createElement("li");

                const icon = document.createElement("i");

                icon.className = "bi bi-check-circle-fill";

                const text = document.createElement("span");

                text.textContent = perk;

                li.append(icon, text);

                modalPerks.appendChild(li);
            });

            modalPerks.classList.remove("d-none");
        }

        /* Изображение товара */

        const image = card.querySelector("img");

        modalIconImg.src = image ? image.src : "assets/img/sword.png";

        modalIconImg.alt = order.name;

        renderModal();

        purchaseModal.show(button);
    });

    /* ==================================================
       СОБЫТИЯ МОДАЛЬНОГО ОКНА
       ================================================== */

    modalElement.addEventListener("shown.bs.modal", () => {
        /*
         * На телефонах не открываем клавиатуру автоматически,
         * чтобы пользователь мог сначала ознакомиться с товаром.
         */

        if (window.matchMedia("(pointer: fine)").matches) {
            playerNick.focus();
        }
    });

    modalElement.addEventListener("hidden.bs.modal", () => {
        if (lastPurchaseButton && lastPurchaseButton.getClientRects().length) {
            lastPurchaseButton.focus({
                preventScroll: true,
            });
        }
    });

    /* ==================================================
       ПРОМОКОДЫ
       ================================================== */

    function applyPromoCode() {
        if (!order) {
            return;
        }

        const code = promoInput.value.trim().toUpperCase();

        if (!code) {
            discount = 0;

            promoMsg.textContent = "Введи промокод";

            promoMsg.className = "promo-msg mt-2 err";

            renderModal();

            return;
        }

        if (Object.prototype.hasOwnProperty.call(PROMO_CODES, code)) {
            discount = PROMO_CODES[code];

            promoMsg.textContent = "Промокод применён: скидка " + Math.round(discount * 100) + "%";

            promoMsg.className = "promo-msg mt-2 ok";
        } else {
            discount = 0;

            promoMsg.textContent = "Такого промокода нет или он устарел";

            promoMsg.className = "promo-msg mt-2 err";
        }

        renderModal();
    }

    $("applyPromo").addEventListener("click", applyPromoCode);

    promoInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();

            applyPromoCode();
        }
    });

    promoInput.addEventListener("input", () => {
        discount = 0;

        promoMsg.textContent = "";

        promoMsg.className = "promo-msg mt-2";

        renderModal();
    });

    /* ==================================================
       ВАЛИДАЦИЯ НИКНЕЙМА
       ================================================== */

    playerNick.addEventListener("input", () => {
        playerNick.classList.remove("is-invalid");
    });

    /* ==================================================
       ОФОРМЛЕНИЕ ЗАКАЗА
       ================================================== */

    purchaseForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!order) {
            return;
        }

        const nick = playerNick.value.trim();

        if (!nick) {
            playerNick.classList.add("is-invalid");

            playerNick.focus();

            return;
        }

        const { total } = orderTotal();

        /*
         * Здесь необходимо подключить серверную часть
         * и платёжный шлюз.
         *
         * Цена, количество, скидка и доступность товара
         * должны повторно проверяться на сервере.
         */

        purchaseModal.hide();

        showToast(`Заказ «${order.name}» для ${nick} ` + `на ${money(total)} — оплата пока не подключена.`);

        purchaseForm.reset();

        discount = 0;

        order = null;
    });

    /* ==================================================
   КНОПКА ВОЗВРАТА НАВЕРХ
   ================================================== */

    const toTopBtn = $("toTopBtn");

    const SCROLL_THRESHOLD = 250;

    function updateToTopButton() {
        const isVisible = window.scrollY > SCROLL_THRESHOLD;

        toTopBtn.classList.toggle("visible", isVisible);
    }

    window.addEventListener("scroll", updateToTopButton, { passive: true });

    toTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth",
        });
    });

    updateToTopButton();
});
