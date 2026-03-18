const PAY_KEY = 'pk_live_784c1eefbc4bd93de0dd13dd31ee2e2b033c2036';
const EMAIL_SERVICE = 'service_1x6x31p';
const EMAIL_TEMPLATE = 'template_vv9zvrl';
const EMAIL_PUBLIC = 'X00-nwtedBT9T_nGB';

// 1. PRODUCT REGISTRY
const PRODUCTS = [
    { id: 'p1', name: 'ARCHIVE_01', price: 15000, img: 'images/p1.jpg', desc: "GREEN CORE // HEAVYWEIGHT 450GSM" },
    { id: 'p2', name: 'ARCHIVE_02', price: 18000, img: 'images/p2.jpg', desc: "BLOOD RED // RAW DISTRESSED COTTON" },
    { id: 'p3', name: 'ARCHIVE_03', price: 20000, img: 'images/p3.jpg', desc: "PINK VOID // GOTHIC PRINT" },
    { id: 'p4', name: 'ARCHIVE_04', price: 25000, img: 'images/p4.jpg', desc: "OBSIDIAN // TECH FABRIC" },
    { id: 'p5', name: 'ARCHIVE_05', price: 22000, img: 'images/p5.jpg', desc: "BONE BLACK // EMBROIDERY" },
    { id: 'p6', name: 'ARCHIVE_06', price: 18000, img: 'images/p6.jpg', desc: "WHITE VOID // OVERSIZED" },
    { id: 'p7', name: 'ARCHIVE_07', price: 22000, img: 'images/p7.jpg', desc: "TRANSIT POLO // LAGOS" },
    { id: 'p8', name: 'ARCHIVE_08', price: 19000, img: 'images/p8.jpg', desc: "URBAN ARMOUR // GREY" },
    { id: 'p9', name: 'ARCHIVE_09', price: 21000, img: 'images/p9.jpg', desc: "NEURAL NAVY // REACTIVE" },
    { id: 'p10', name: 'ARCHIVE_10', price: 25000, img: 'images/p10.jpg', desc: "CHARCOAL // ACID WASH" },
    { id: 'p11', name: 'ARCHIVE_11', price: 30000, img: 'images/p11.jpg', desc: "IVORY PREMIUM // SIGNATURE" }
];

let cart = [];
let currency = 'NGN';
const RATE = 1650;

// 2. CRITICAL FIX: BOOT SEQUENCE & LOADER
window.addEventListener('load', () => {
    const counter = document.getElementById('loadPercent');
    const logo = document.getElementById('glitchLogo');
    const loader = document.getElementById('initial-loader');
    let count = 0;

    // A. The Loading Animation
    const bootInterval = setInterval(() => {
        count += Math.floor(Math.random() * 12) + 1;
        
        if (count >= 100) {
            count = 100;
            clearInterval(bootInterval);
            executeReveal();
        }
        if(counter) counter.innerText = count + "%";
    }, 30);

    // B. THE SAFETY SWITCH (If count fails, reveal anyway after 4s)
    setTimeout(() => {
        if (loader && loader.style.display !== 'none') {
            console.warn("AnXiEtY: Emergency Reveal Triggered");
            executeReveal();
        }
    }, 4000);

    function executeReveal() {
        if(counter) counter.classList.add('hide');
        if(logo) logo.classList.remove('hide');
        
        setTimeout(() => {
            if(loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    document.body.style.overflow = 'auto'; // Re-enable scrolling
                }, 600);
            }
        }, 1200);
    }

    renderHome();
});

// 3. NAVIGATION ENGINE (Ensuring pages actually display)
function fluidNavigate(targetId, callback = null) {
    const overlay = document.getElementById('transition-overlay');
    if(overlay) {
        overlay.classList.remove('hide');
        overlay.style.opacity = '1';
    }

    setTimeout(() => {
        const pages = document.querySelectorAll('.page');
        pages.forEach(p => {
            p.classList.remove('active');
            p.style.display = 'none'; 
        });

        const target = document.getElementById(targetId);
        if(target) {
            target.style.display = 'block';
            setTimeout(() => target.classList.add('active'), 10);
        }
        
        if(callback) callback();
        window.scrollTo(0,0);

        setTimeout(() => {
            if(overlay) {
                overlay.style.opacity = '0';
                setTimeout(() => overlay.classList.add('hide'), 500);
            }
        }, 500);
    }, 800);
}

// 4. THE RENDER ENGINE
function renderHome() {
    const grid = document.getElementById('mainGrid');
    if(!grid) return;
    grid.innerHTML = PRODUCTS.map(p => `
        <div class="product-card btn-anim" onclick="openProductPage('${p.id}')">
            <div class="frame-img">
                <img src="${p.img}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x400/0a0a0b/f5f5f5?text=${p.name}'">
            </div>
            <div class="card-meta">
                <h3 class="gothic-text">${p.name}</h3>
                <p class="mono-text">${formatPrice(p.price)}</p>
            </div>
        </div>`).join('');
}

function openProductPage(id) {
    const p = PRODUCTS.find(prod => prod.id === id);
    const detail = document.getElementById('detailContent');
    if(!p || !detail) return;

    fluidNavigate('productDetailPage', () => {
        detail.innerHTML = `
            <div class="frame-box detail-split">
                <div class="frame-img-wrap"><img src="${p.img}"></div>
                <div class="frame-info-wrap">
                    <h1 class="gothic-text">${p.name}</h1>
                    <p class="contrast-label">${p.desc}</p>
                    <h2 class="gothic-text">${formatPrice(p.price)}</h2>
                    <button class="prime-btn btn-anim" onclick="addToBag('${p.id}')">ADD_TO_BAG</button>
                    <button class="nav-link btn-anim" style="margin-top:15px; width:100%;" onclick="fluidNavigate('homePage')">BACK</button>
                </div>
            </div>`;
    });
}

// 5. COMMERCE & UTILITY
function addToBag(id) {
    const item = PRODUCTS.find(p => p.id === id);
    if(item) {
        cart.push(item);
        const countLabel = document.getElementById('cartCount');
        if(countLabel) countLabel.innerText = cart.length;
        updateCartUI();
        fluidNavigate('cartPage');
    }
}

function updateCartUI() {
    const list = document.getElementById('fullCartList');
    const totalDisp = document.getElementById('cartTotal');
    if(!list || !totalDisp) return;
    
    let total = cart.reduce((sum, i) => sum + i.price, 0);
    totalDisp.innerText = `TOTAL: ${formatPrice(total)}`;
    list.innerHTML = cart.map((item, i) => `
        <div class="bag-row">
            <p class="gothic-text">${item.name}</p>
            <button class="remove-btn" onclick="removeFromCart(${i})">REMOVE</button>
        </div>`).join('');
}

function removeFromCart(i) {
    cart.splice(i, 1);
    const countLabel = document.getElementById('cartCount');
    if(countLabel) countLabel.innerText = cart.length;
    updateCartUI();
}

function processFinalPayment() {
    const email = document.getElementById('custEmail').value;
    const name = document.getElementById('custName').value;
    if(!email || !name || cart.length === 0) return alert("REQUIRED: NAME_AND_EMAIL");

    if (typeof PaystackPop === 'undefined') return alert("SYSTEM_OFFLINE: REFRESH_PAGE");

    let handler = PaystackPop.setup({
        key: PAY_KEY,
        email: email,
        amount: cart.reduce((s, i) => s + i.price, 0) * 100,
        currency: 'NGN',
        callback: () => {
            alert("SUCCESS. CHECK_EMAIL.");
            location.reload();
        }
    });
    handler.openIframe();
}

function formatPrice(amt) { return currency === 'USD' ? `$${(amt / RATE).toFixed(2)}` : `₦${amt.toLocaleString()}`; }
function toggleTheme() { document.body.classList.toggle('light-mode'); }
function toggleCurrency() { currency = (currency === 'NGN') ? 'USD' : 'NGN'; document.getElementById('currLabel').innerText = currency; renderHome(); updateCartUI(); }
