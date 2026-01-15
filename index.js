const foods = [
    { name: "ข้าวผัด", desc: "ข้าวหอมมะลิผัดไข่ใส่หมู", price: 50 },
    { name: "ผัดกะเพรา", desc: "รสจัดจ้าน ใบกะเพราแท้", price: 55 },
    { name: "ต้มยำกุ้ง", desc: "กุ้งแม่น้ำ น้ำข้น", price: 120 },
    { name: "แกงเขียวหวาน", desc: "เครื่องแกงตำเอง กะทิสด", price: 80 },
    { name: "ส้มตำ", desc: "มะละกอกรอบ ปูปลาร้า", price: 40 },
    { name: "ไก่ทอด", desc: "กรอบนอก นุ่มใน", price: 60 }
];

const foodList = document.getElementById("food-list");
const cartItemsContainer = document.getElementById("cart-items");
const cartSummary = document.getElementById("cart-summary");

let cart = [];

function renderFoodList() {
    foodList.innerHTML = '';
    foods.forEach((food) => {
        const fooditem = `
        <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <div class="flex gap-4">
                <div class="w-20 h-20 bg-gray-300 rounded-md flex-shrink-0 flex items-center justify-center text-gray-500">IMG</div>
                <div class="flex-1">
                    <h3 class="font-bold text-lg text-yellow-600">${food.name}</h3>
                    <p class="text-sm text-yellow-600">${food.desc}</p>
                    <p class="text-yellow-600 font-bold mt-1">฿${food.price}</p>
                </div>
            </div>
            <button class="w-full bg-orange-100 text-yellow-600 font-bold py-2 rounded-md hover:bg-orange-200 transition" 
                onclick="addToCart('${food.name}', ${food.price})">
                + เพิ่มลงตะกร้า
            </button>
        </div>
        `;
        foodList.innerHTML += fooditem;
    });
}
renderFoodList();


function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    renderCart();
}

function renderCart() {
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-yellow-600 text-center mt-10">ยังไม่มีสินค้าในตะกร้า</p>';
        cartSummary.classList.add('hidden');
        return;
    }


    cartSummary.classList.remove('hidden');

    let totalAmount = 0;
    let totalItems = 0;


    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;
        totalItems += item.quantity;

        const cartItemHtml = `
            <div class="bg-orange-50 p-3 rounded-lg border border-orange-100 relative group">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h4 class="font-bold text-yellow-600">${item.name}</h4>
                        <p class="text-xs text-yellow-600">ราคาต่อชิ้น: ฿${item.price}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-yellow-600">฿${itemTotal}</p>
                    </div>
                </div>
                
                <div class="flex justify-between items-center mt-2">
                    <div class="flex items-center space-x-2 bg-white rounded-md border border-gray-200 px-2 py-1">
                        <button onclick="decreaseQty(${index})" class="text-yellow-600 hover:text-red-500 font-bold px-2">-</button>
                        <span class="text-sm font-bold text-gray-700 w-4 text-center">${item.quantity}</span>
                        <button onclick="increaseQty(${index})" class="text-yellow-600 hover:text-green-500 font-bold px-2">+</button>
                    </div>
                    <button onclick="removeItem(${index})" class="text-xs text-red-500 hover:underline">ลบรายการ</button>
                </div>
            </div>
        `;
        cartItemsContainer.innerHTML += cartItemHtml;
    });

    document.getElementById('total-items').innerText = totalItems;
    document.getElementById('total-price').innerText = totalAmount;
}



function increaseQty(index) {
    cart[index].quantity++;
    renderCart();
}

function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {

        cart.splice(index, 1);
    }
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}