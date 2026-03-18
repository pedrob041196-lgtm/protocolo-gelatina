// App State
let appState = {
    favorites: JSON.parse(localStorage.getItem('gelatina_favorites') || '[]'),
    plan30: JSON.parse(localStorage.getItem('gelatina_plan30') || '{"completedDays":[], "portions":{}}'),
    shopping: JSON.parse(localStorage.getItem('gelatina_shopping') || '[]'),
    currentPlanDay: 1,
    activeCategory: null
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Determine current plan day (first uncompleted day, or 1)
    let nextDay = 1;
    for (let i = 1; i <= 30; i++) {
        if (!appState.plan30.completedDays.includes(i)) {
            nextDay = i;
            break;
        }
    }
    appState.currentPlanDay = nextDay;

    updateHomeProgress();
    renderCategories();
    renderRecipes();
    initPlan30();
    initShopping();
    renderFavorites();
});

// Navigation
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${pageId}`).classList.add('active');

    // Update bottom nav
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    let navBtn = document.getElementById(`nav-${pageId}`);
    if (navBtn) navBtn.classList.add('active');

    // Scroll to top
    window.scrollTo(0, 0);

    if (pageId === 'favorites') renderFavorites();
    if (pageId === 'plan30') updatePlanUI();
}

function goBack() {
    navigateTo('home');
}

// ------ HOME ------
function updateHomeProgress() {
    document.getElementById('plan-current-day').innerText = appState.currentPlanDay;
    document.getElementById('plan-progress-count').innerText = appState.plan30.completedDays.length;
}

function renderCategories() {
    const grid = document.getElementById('categories-grid');
    grid.innerHTML = CATEGORIES.map(cat => `
        <button class="category-btn" data-cat="${cat.name}" onclick="filterByCategory('${cat.name}')">
            <div class="cat-icon" style="background:${cat.color}; width:48px; height:48px; display:flex; justify-content:center; align-items:center; border-radius:12px; margin-bottom:8px;">${cat.emoji}</div>
            <span class="cat-label">${cat.name}</span>
        </button>
    `).join('');
}

function filterByCategory(catName) {
    if (appState.activeCategory === catName) {
        appState.activeCategory = null; // toggle off
    } else {
        appState.activeCategory = catName;
    }

    // Update UI
    document.querySelectorAll('.category-btn').forEach(btn => {
        if (btn.dataset.cat === appState.activeCategory) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    document.getElementById('recipes-section-title').innerText = appState.activeCategory || "Todas las Recetas";
    renderRecipes();
}

function filterRecipes() {
    appState.activeCategory = null;
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    const query = document.getElementById('search-input').value.toLowerCase();
    document.getElementById('recipes-section-title').innerText = query ? "Resultados" : "Todas las Recetas";
    renderRecipes(query);
}

function renderRecipes(searchQuery = '') {
    let filtered = RECIPES;
    if (appState.activeCategory) {
        filtered = RECIPES.filter(r => r.category === appState.activeCategory);
    }
    if (searchQuery) {
        filtered = RECIPES.filter(r =>
            r.title.toLowerCase().includes(searchQuery) ||
            r.ingredients.some(i => i.toLowerCase().includes(searchQuery))
        );
    }

    const grid = document.getElementById('recipes-grid');
    grid.innerHTML = filtered.map(recipe => createRecipeCardHTML(recipe)).join('');
}

function createRecipeCardHTML(recipe, actionContext = 'home') {
    const isFav = appState.favorites.includes(recipe.id);
    return `
        <div class="recipe-card" onclick="openRecipe(${recipe.id}, '${actionContext}')">
            <div class="recipe-card-icon" style="background:${recipe.catColor};">${recipe.catEmoji}</div>
            <div class="recipe-card-content">
                <div class="recipe-card-title">${recipe.title}</div>
                <div class="recipe-card-meta">
                    <span>⏱ ${recipe.time}</span>
                    <span>·</span>
                    <span>👥 ${recipe.servings}</span>
                </div>
            </div>
            <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFav(${recipe.id});">
                ${isFav ? '❤️' : '🤍'}
            </button>
        </div>
    `;
}

// ------ RECIPE DETAIL ------
function openRecipe(id, fromContext) {
    const recipe = RECIPES.find(r => r.id === id);
    if (!recipe) return;

    const isFav = appState.favorites.includes(recipe.id);

    const detailHtml = `
        <div class="recipe-hero" style="background:${recipe.catColor};">
            ${recipe.catEmoji}
            <div class="recipe-header-btns">
                <button onclick="navigateTo('${fromContext === 'favorites' ? 'favorites' : (fromContext === 'plan30' ? 'plan30' : 'home')}')">←</button>
                <button class="fav-btn" style="color: ${isFav ? 'var(--primary)' : '#888'}" onclick="toggleFav(${recipe.id}); openRecipe(${recipe.id}, '${fromContext}')">
                    ${isFav ? '❤️' : '🤍'}
                </button>
            </div>
        </div>
        <div class="recipe-content">
            <span class="recipe-badge">${recipe.category}</span>
            <h1 class="recipe-detail-title">${recipe.title}</h1>
            
            <div class="recipe-detail-meta">
                <span>⏱ ${recipe.time}</span>
                <span>👥 ${recipe.servings}</span>
            </div>
            
            <div class="recipe-tags">
                ${recipe.tags.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
            
            <div class="detail-section">
                <h3>🛒 Ingredientes</h3>
                <ul class="ingredients-list">
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h3>👩‍🍳 Preparación</h3>
                <div class="steps-list">
                    ${recipe.steps.map((st, idx) => `
                        <div class="step-item">
                            <div class="step-num">${idx + 1}</div>
                            <div>${st}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h3>💡 Beneficio</h3>
                <div class="benefit-card">
                    <div>${recipe.benefit}</div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('recipe-detail').innerHTML = detailHtml;
    navigateTo('recipe');
}

function toggleFav(id) {
    const idx = appState.favorites.indexOf(id);
    if (idx > -1) appState.favorites.splice(idx, 1);
    else appState.favorites.push(id);

    localStorage.setItem('gelatina_favorites', JSON.stringify(appState.favorites));

    // Refresh UI without full re-render
    renderRecipes(document.getElementById('search-input').value.toLowerCase());
    if (document.getElementById('page-favorites').classList.contains('active')) {
        renderFavorites();
    }
}

function renderFavorites() {
    const favs = RECIPES.filter(r => appState.favorites.includes(r.id));
    const grid = document.getElementById('favorites-grid');
    const empty = document.getElementById('favorites-empty');
    if (favs.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';
        grid.innerHTML = favs.map(recipe => createRecipeCardHTML(recipe, 'favorites')).join('');
    }
}

// ------ PLAN 30 ------
function initPlan30() {
    let calHtml = '';
    for (let i = 1; i <= 30; i++) {
        calHtml += `<button class="cal-day" id="cal-day-${i}" onclick="selectPlanDay(${i})">${i}</button>`;
    }
    document.getElementById('plan30-calendar').innerHTML = calHtml;
    selectPlanDay(appState.currentPlanDay);
    updatePlanUI();
}

function selectPlanDay(day) {
    appState.currentPlanDay = day;
    updatePlanUI();
}

function changePlanDay(delta) {
    let newDay = appState.currentPlanDay + delta;
    if (newDay >= 1 && newDay <= 30) {
        appState.currentPlanDay = newDay;
        updatePlanUI();
    }
}

function updatePlanUI() {
    // Top counters
    document.getElementById('plan30-completed').innerText = appState.plan30.completedDays.length;
    updateHomeProgress();

    // Calendar classes
    for (let i = 1; i <= 30; i++) {
        let btn = document.getElementById(`cal-day-${i}`);
        if (btn) {
            btn.className = 'cal-day';
            if (appState.plan30.completedDays.includes(i)) {
                btn.classList.add('done');
                btn.innerHTML = '✅';
            } else {
                btn.innerHTML = i;
            }
            if (i === appState.currentPlanDay) btn.classList.add('active');
        }
    }

    // Header Label
    document.getElementById('plan30-day-label').innerText = `Día ${appState.currentPlanDay}`;

    // Recipe Card
    let recipeIndex = appState.currentPlanDay - 1;
    let recipe = RECIPES[recipeIndex];
    if (recipe) {
        document.getElementById('plan30-recipe-card').innerHTML = `
            <div class="plan-recipe-header" onclick="openRecipe(${recipe.id}, 'plan30')">
                <div class="plan-recipe-icon" style="background:${recipe.catColor}; padding:12px; border-radius:16px;">${recipe.catEmoji}</div>
                <div class="plan-recipe-info">
                    <h3>${recipe.title}</h3>
                    <div class="plan-recipe-meta">${recipe.time} · ${recipe.category}</div>
                </div>
            </div>
            <div class="plan-recipe-tip">💡 ${recipe.benefit}</div>
        `;
    }

    // Done Actions
    const isDone = appState.plan30.completedDays.includes(appState.currentPlanDay);
    const markBtn = document.getElementById('mark-done-btn');
    if (isDone) {
        markBtn.classList.add('done');
        markBtn.innerText = 'Día Completado ✓';
    } else {
        markBtn.classList.remove('done');
        markBtn.innerText = 'Marcar como Hecho';
    }

    // Portions
    const pKey = `day_${appState.currentPlanDay}`;
    const portions = appState.plan30.portions[pKey] || { 1: false, 2: false };

    const p1Btn = document.getElementById('portion1-btn');
    if (portions[1]) p1Btn.classList.add('done'); else p1Btn.classList.remove('done');

    const p2Btn = document.getElementById('portion2-btn');
    if (portions[2]) p2Btn.classList.add('done'); else p2Btn.classList.remove('done');
}

function toggleDayDone() {
    const day = appState.currentPlanDay;
    const idx = appState.plan30.completedDays.indexOf(day);
    if (idx > -1) {
        appState.plan30.completedDays.splice(idx, 1);
    } else {
        appState.plan30.completedDays.push(day);
    }
    savePlan();
    updatePlanUI();
}

function togglePortion(pNum) {
    const day = appState.currentPlanDay;
    const pKey = `day_${day}`;
    if (!appState.plan30.portions[pKey]) appState.plan30.portions[pKey] = { 1: false, 2: false };

    appState.plan30.portions[pKey][pNum] = !appState.plan30.portions[pKey][pNum];

    // auto complete day if both true?
    if (appState.plan30.portions[pKey][1] && appState.plan30.portions[pKey][2]) {
        if (!appState.plan30.completedDays.includes(day)) appState.plan30.completedDays.push(day);
    }

    savePlan();
    updatePlanUI();
}

function savePlan() {
    localStorage.setItem('gelatina_plan30', JSON.stringify(appState.plan30));
}


// ------ SHOPPING ------
let activeWeek = 1;

function initShopping() {
    selectWeek(1);
}

function selectWeek(weekNum) {
    activeWeek = weekNum;
    document.querySelectorAll('.week-tab').forEach((tab, i) => {
        if (i + 1 === weekNum) tab.classList.add('active');
        else tab.classList.remove('active');
    });

    renderShoppingList();
}

function renderShoppingList() {
    const weekData = COMPRAS.find(c => c.week === activeWeek);
    if (!weekData) return;

    const html = weekData.items.map(item => {
        const id = `item_${activeWeek}_${item.name.replace(/[^a-zA-Z]/g, '')}`;
        const isChecked = appState.shopping.includes(id);
        return `
            <div class="shopping-item ${isChecked ? 'checked' : ''}" onclick="toggleShoppingItem('${id}')">
                <div class="shopping-checkbox ${isChecked ? 'checked' : ''}"></div>
                <div class="shopping-item-info">
                    <div class="shopping-item-name">${item.name}</div>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('shopping-list').innerHTML = html;
}

function toggleShoppingItem(id) {
    const idx = appState.shopping.indexOf(id);
    if (idx > -1) appState.shopping.splice(idx, 1);
    else appState.shopping.push(id);

    localStorage.setItem('gelatina_shopping', JSON.stringify(appState.shopping));
    renderShoppingList();
}
