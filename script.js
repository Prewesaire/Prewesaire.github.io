// LocalStorage başlangıç
let products = JSON.parse(localStorage.getItem("products")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let activeUser = null;
const OWNER_PASSWORD = "1234"; // Owner şifresi, değiştir

// Giriş fonksiyonu
function login(type) {
    const nicknameInput = document.getElementById("nickname").value.trim();
    if (!nicknameInput) return alert("Takma adınızı girin!");

    if (type === 'owner') {
        const pass = prompt("Owner şifresini girin:");
        if (pass !== OWNER_PASSWORD) return alert("Şifre yanlış!");
        showStore(true);
    } else {
        // Müşteri
        let user = users.find(u => u.nickname === nicknameInput);
        if (!user) {
            user = { nickname: nicknameInput, coins: 0 };
            users.push(user);
            localStorage.setItem("users", JSON.stringify(users));
        }
        activeUser = user;
        showStore(false);
    }
}

// Mağaza ekranını göster
function showStore(isOwner) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("store-screen").style.display = "block";
    document.getElementById("owner-panel").style.display = isOwner ? "block" : "none";

    if (activeUser) {
        document.getElementById("coin").innerText = activeUser.coins;
        document.getElementById("user-name").innerText = activeUser.nickname;
    }

    loadProducts();
    if (isOwner) loadUsersDropdown();
}

// Ürünleri yükle
function loadProducts() {
    const list = document.getElementById("product-list");
    list.innerHTML = "";
    products.forEach((p, index) => {
        list.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Fiyat: ${p.price} coin</p>
                <button onclick="buyProduct(${index})">Satın Al</button>
            </div>
        `;
    });
}

// Ürün ekle
function addProduct() {
    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);

    if (!name || !price) return alert("Boş bırakma!");
    products.push({ name, price });
    localStorage.setItem("products", JSON.stringify(products));
    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    loadProducts();
    alert("Ürün eklendi!");
}

// Ürün satın alma
function buyProduct(index) {
    const product = products[index];
    if (!activeUser) return alert("Önce giriş yapın!");
    if (activeUser.coins < product.price) return alert("Yetersiz coin!");
    activeUser.coins -= product.price;
    localStorage.setItem("users", JSON.stringify(users));
    document.getElementById("coin").innerText = activeUser.coins;
    alert(`Satın alındı: ${product.name}`);
}

// Owner kullanıcıya coin verme
function loadUsersDropdown() {
    const select = document.getElementById("userSelect");
    select.innerHTML = "";
    users.forEach((u, i) => {
        select.innerHTML += `<option value="${i}">${u.nickname} (Coin: ${u.coins})</option>`;
    });
}

function giveCoins() {
    const select = document.getElementById("userSelect");
    const index = select.value;
    const amount = Number(document.getElementById("coinAmount").value);
    if (!amount) return alert("Coin miktarını girin!");
    users[index].coins += amount;
    localStorage.setItem("users", JSON.stringify(users));
    loadUsersDropdown();
    document.getElementById("coinAmount").value = "";
    alert(`${users[index].nickname} kullanıcısına ${amount} coin verildi!`);
}
