const services = [
    { id: 1, title: "Классический массаж", type: "Массаж", price: 2500, duration: 60, rating: 4.8, badge: "Хит", photo: "img/service-massage.jpg", description: "Расслабляющий массаж всего тела для снятия напряжения и восстановления сил.", master: "Анна Петрова" },
    { id: 2, title: "Спа-ритуал «Гармония»", type: "Спа-ритуалы", price: 5500, duration: 120, rating: 4.9, badge: "Топ", photo: "img/service-ritual.jpg", description: "Комплексная программа: пилинг, обёртывание, массаж и ароматерапия.", master: "Елена Соколова" },
    { id: 3, title: "Уход за лицом «Сияние»", type: "Уход за лицом", price: 3200, duration: 60, rating: 4.7, badge: "Новинка", photo: "img/service-face.jpg", description: "Глубокое очищение, увлажнение и питание кожи лица.", master: "Ольга Иванова" },
    { id: 4, title: "Ароматерапия", type: "Ароматерапия", price: 1800, duration: 45, rating: 4.5, badge: "Легенда", photo: "img/service-aroma.jpg", description: "Сеанс ароматерапии с эфирными маслами для расслабления.", master: "Дмитрий Орлов" },
    { id: 5, title: "Стоун-терапия", type: "Массаж", price: 3800, duration: 90, rating: 4.6, badge: "Премиум", photo: "img/service-stone.jpg", description: "Массаж горячими камнями для глубокого расслабления.", master: "Анна Петрова" },
    { id: 6, title: "Спа-программа для двоих", type: "Спа-ритуалы", price: 8900, duration: 150, rating: 4.8, badge: "Для пар", photo: "img/service-couple.jpg", description: "Романтическая программа для двоих: массаж, ароматерапия и шампанское.", master: "Елена Соколова" },
    { id: 7, title: "Пилинг «Обновление»", type: "Уход за лицом", price: 2900, duration: 50, rating: 4.4, badge: "Российское", photo: "img/service-peel.jpg", description: "Химический пилинг для обновления кожи и выравнивания тона.", master: "Ольга Иванова" },
    { id: 8, title: "Расслабляющая ванна", type: "Ароматерапия", price: 1500, duration: 40, rating: 4.3, badge: "Эксклюзив", photo: "img/service-bath.jpg", description: "Ароматическая ванна с морской солью и эфирными маслами.", master: "Дмитрий Орлов" }
];

const state = {
    user: null,
    favorites: [],
    bookings: [],
    history: [],
    currentPage: "home",
    currentService: null,
    filters: { types: [], priceFrom: null, priceTo: null, durations: [], rating: null },
    sort: "popular"
};

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const page = document.getElementById("page-" + pageId);
    if (page) page.classList.add("active");

    document.querySelectorAll(".nav__link").forEach(l => l.classList.remove("active"));
    const navLink = document.querySelector(`.nav__link[data-page="${pageId}"]`);
    if (navLink) navLink.classList.add("active");

    state.currentPage = pageId;

    if (pageId === "catalog") renderCatalog();
    if (pageId === "profile") renderProfile();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function createServiceCard(s) {
    const isFav = state.favorites.includes(s.id);
    return `
        <div class="card" data-id="${s.id}">
            <div style="position:relative">
                <img class="card__poster" src="${s.photo}" alt="${s.title}" loading="lazy"
     onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('afterbegin','<div class=&quot;card__poster card__poster--empty&quot;>Фото скоро</div>')">
                ${s.badge ? `<span class="card__badge">${s.badge}</span>` : ""}
            </div>
            <div class="card__body">
                <h3 class="card__title">${s.title}</h3>
                <div class="card__meta">${s.type} · ${s.duration} мин</div>
                <div class="card__rating">★ ${s.rating}</div>
                <div class="card__footer">
                    <button class="btn btn--solid" onclick="openService(${s.id})">Подробнее</button>
                    <button class="card__fav ${isFav ? "active" : ""}" onclick="toggleFavorite(${s.id})" title="В избранное">♥</button>
                </div>
            </div>
        </div>
    `;
}

function openService(id) {
    state.currentService = services.find(s => s.id === id);
    if (!state.currentService) return;

    const s = state.currentService;
    const isFav = state.favorites.includes(s.id);

    document.getElementById("serviceDetail").innerHTML = `
        <div class="service-detail">
            <img class="service-detail__photo" src="${s.photo}" alt="${s.title}">
            <div class="service-detail__info">
                <h1>${s.title}</h1>
                <div class="service-detail__meta">${s.type} · ${s.duration} мин · Мастер: ${s.master}</div>
                <div class="service-detail__price">${s.price} ₽</div>
                <p class="service-detail__desc">${s.description}</p>
                <div class="service-detail__actions">
                    <button class="btn btn--solid" onclick="startBooking()">Записаться</button>
                    <button class="btn btn--ghost" onclick="toggleFavorite(${s.id}); openService(${s.id})">
                        ${isFav ? "Убрать из избранного" : "В избранное"}
                    </button>
                </div>
            </div>
        </div>
    `;
    showPage("service");
}

function toggleFavorite(id) {
    const index = state.favorites.indexOf(id);
    if (index === -1) state.favorites.push(id);
    else state.favorites.splice(index, 1);
    renderPopular();
    if (state.currentPage === "catalog") renderCatalog();
    if (state.currentPage === "profile") renderProfile();
}

function renderPopular() {
    const grid = document.getElementById("popularGrid");
    if (!grid) return;
    grid.innerHTML = services.slice(0, 5).map(createServiceCard).join("");
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;

    let list = services.filter(s => {
        if (state.filters.types.length && !state.filters.types.includes(s.type)) return false;
        if (state.filters.priceFrom && s.price < state.filters.priceFrom) return false;
        if (state.filters.priceTo && s.price > state.filters.priceTo) return false;
        if (state.filters.durations.length) {
            const ok = state.filters.durations.some(d => {
                if (d === 60) return s.duration <= 60;
                if (d === 90) return s.duration > 60 && s.duration <= 90;
                if (d === 120) return s.duration > 90 && s.duration <= 120;
                if (d === 999) return s.duration > 120;
                return true;
            });
            if (!ok) return false;
        }
        if (state.filters.rating && s.rating < state.filters.rating) return false;
        return true;
    });

    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (state.sort === "price") list.sort((a, b) => a.price - b.price);
    if (state.sort === "popular") list.sort((a, b) => b.rating - a.rating);

    grid.innerHTML = list.length
        ? list.map(createServiceCard).join("")
        : `<p style="color:var(--ink-dim)">Ничего не найдено. Попробуйте изменить фильтры.</p>`;

    const count = document.getElementById("resultsCount");
    if (count) count.textContent = `Найдено: ${list.length}`;
}

function applyFilters() {
    const types = [...document.querySelectorAll("#typeFilters input:checked")].map(i => i.value);
    const priceFrom = document.getElementById("priceFrom").value;
    const priceTo = document.getElementById("priceTo").value;

    const durChecks = [...document.querySelectorAll('.filter-group input[type="checkbox"]')]
        .filter(i => i.value && [60, 90, 120, 999].includes(parseInt(i.value)) && i.checked)
        .map(i => parseInt(i.value));

    const ratingChecks = [...document.querySelectorAll('.filter-group input[type="checkbox"]')]
        .filter(i => i.value && !isNaN(i.value) && !([60, 90, 120, 999].includes(parseInt(i.value))) && i.checked)
        .map(i => parseFloat(i.value));

    const rating = ratingChecks.length ? Math.max(...ratingChecks) : null;

    state.filters = {
        types,
        priceFrom: priceFrom ? parseInt(priceFrom) : null,
        priceTo: priceTo ? parseInt(priceTo) : null,
        durations: durChecks,
        rating
    };

    state.sort = document.getElementById("sortSelect").value;
    renderCatalog();
}

function resetFilters() {
    document.querySelectorAll("#typeFilters input").forEach(i => i.checked = false);
    document.getElementById("priceFrom").value = "";
    document.getElementById("priceTo").value = "";
    document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(i => i.checked = false);
    state.filters = { types: [], priceFrom: null, priceTo: null, durations: [], rating: null };
    renderCatalog();
}

function startBooking() {
    if (!state.user) { openAuth(); return; }
    openBookingModal();
}

function openBookingModal() {
    const modal = document.getElementById("bookingModal");
    const step = document.getElementById("bookingStep");
    const s = state.currentService || services[0];
    step.innerHTML = `
        <p style="margin-bottom:16px;color:var(--ink-dim)">${s.title} — ${s.price} ₽</p>
        <div class="form-group">
            <label>Дата посещения</label>
            <input type="date" id="bookingDate">
        </div>
        <div class="form-group">
            <label>Время</label>
            <select id="bookingTime">
                <option>10:00</option>
                <option>12:00</option>
                <option>14:00</option>
                <option>16:00</option>
                <option>18:00</option>
            </select>
        </div>
        <div class="form-group">
            <label>Количество человек</label>
            <input type="number" id="bookingPeople" value="1" min="1" max="10">
        </div>
        <button class="btn btn--solid btn--full" onclick="confirmBooking()">Записаться</button>
    `;
    modal.classList.add("active");
}

function confirmBooking() {
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;
    const people = document.getElementById("bookingPeople").value;
    if (!date) { alert("Выберите дату"); return; }
    state.bookings.push({ serviceId: state.currentService?.id, date, time, people });
    document.getElementById("bookingModal").classList.remove("active");
    alert("Запись успешно оформлена!");
    if (state.currentPage === "profile") renderProfile();
}

function openAuth() {
    document.getElementById("authModal").classList.add("active");
}

function handleAuth(e) {
    e.preventDefault();
    const email = document.getElementById("authEmail").value;
    state.user = { email };
    document.getElementById("authModal").classList.remove("active");
    alert("Добро пожаловать, " + email + "!");
}

function renderProfile() {
    const content = document.getElementById("profileContent");
    if (!content) return;

    const activeTab = document.querySelector(".profile__tabs .tab.active")?.dataset.tab || "bookings";

    if (activeTab === "bookings") {
        content.innerHTML = state.bookings.length
            ? `<h3>Мои записи</h3><ul>${state.bookings.map(b => {
                const s = services.find(x => x.id === b.serviceId);
                return `<li>${s ? s.title : "Услуга"} — ${b.date} в ${b.time} (${b.people} чел.)</li>`;
            }).join("")}</ul>`
            : `<h3>Мои записи</h3><p>У вас пока нет активных записей.</p>`;
    } else if (activeTab === "history") {
        content.innerHTML = state.history.length
            ? `<h3>История посещений</h3><ul>${state.history.map(id => {
                const s = services.find(x => x.id === id);
                return `<li>${s ? s.title : "Услуга #" + id}</li>`;
            }).join("")}</ul>`
            : `<h3>История посещений</h3><p>История посещений пуста.</p>`;
    } else if (activeTab === "favorites") {
        const favServices = services.filter(s => state.favorites.includes(s.id));
        content.innerHTML = favServices.length
            ? `<h3>Избранное</h3><div class="asymmetric">${favServices.map(createServiceCard).join("")}</div>`
            : `<h3>Избранное</h3><p>В избранном пока нет процедур.</p>`;
    } else {
        content.innerHTML = `
            <h3>Настройки профиля</h3>
            <div class="form-group"><label>Email</label><input type="email" value="${state.user?.email || ""}" id="profileEmail"></div>
            <button class="btn btn--solid" onclick="saveProfile()">Сохранить</button>
        `;
    }
}

function saveProfile() {
    const email = document.getElementById("profileEmail").value;
    if (state.user) state.user.email = email;
    alert("Данные сохранены");
}

document.addEventListener("DOMContentLoaded", () => {
    const types = [...new Set(services.map(s => s.type))];
    const typeBox = document.getElementById("typeFilters");
    if (typeBox) {
        typeBox.innerHTML = types.map(t =>
            `<label><input type="checkbox" value="${t}"> ${t}</label>`
        ).join("");
    }

    document.querySelectorAll("[data-page]").forEach(el => {
        el.addEventListener("click", e => {
            e.preventDefault();
            showPage(el.dataset.page);
        });
    });

    document.getElementById("profileBtn").addEventListener("click", () => {
        if (!state.user) openAuth();
        else showPage("profile");
    });

    document.getElementById("applyFiltersBtn").addEventListener("click", applyFilters);
    document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);
    document.getElementById("sortSelect").addEventListener("change", e => {
        state.sort = e.target.value;
        renderCatalog();
    });

    document.getElementById("modalClose").addEventListener("click", () => {
        document.getElementById("bookingModal").classList.remove("active");
    });
    document.getElementById("authClose").addEventListener("click", () => {
        document.getElementById("authModal").classList.remove("active");
    });
    document.getElementById("authForm").addEventListener("submit", handleAuth);

    document.querySelectorAll(".profile__tabs .tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".profile__tabs .tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderProfile();
        });
    });

    renderPopular();
});