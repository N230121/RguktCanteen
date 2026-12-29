// Global Variable (Accessible everywhere)
var canteenName = "RGUKT Canteen";
let eventClickCount = 0;
let cart = [];

// Menu Data
var menuItems = [
    { name: "Chicken Fried Rice", price: 60 },
    { name: "Egg Rice", price: 50 },
    { name: "Veg Fried Rice", price: 40 },
    { name: "Veg Noodles", price: 40 },
    { name: "Chicken Noodles", price: 60 },
    { name: "Chicken Dum Biryani", price: 40 },
    { name: "Rambo Chicken Biryani", price: 200 },
    { name: "SP Chicken Biryani", price: 210 },
    { name: "Egg Puff", price: 20 }
];

// Helper to clear output boxes
function clearOutput(boxId) {
    document.getElementById(boxId).innerHTML = "Output cleared.";
}

// Helper to safely show user-typed text
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// 1. Home
function showHomeInfo() {
    let result = "<b>Welcome to " + canteenName + "!</b><br>";
    result += "External JavaScript File: <b>JS/script.js</b> (loaded with <code>defer</code>)<br>";
    result += "Total Menu Items: <b>" + menuItems.length + "</b><br>";
    result += "Total Sections: <b>7</b> (Home, Variables &amp; Scope, Functions, Events, Event Triggers, Popup Boxes, Food Menu &amp; Cart)";

    document.getElementById("home-output").innerHTML = result;
}

// 2. Variables & Scope
function showVariables() {
    const location = "Campus Main Block"; // const cannot be reassigned
    let openTables = 12;                  // let is block scoped
    var isOpen = true;                    // var is function scoped
    let todayOffer;                       // undefined

    let result = "<b>var, let, const &amp; Data Types</b><br>";
    result += "canteenName (Global var): " + canteenName + " (" + typeof canteenName + ")<br>";
    result += "location (const): " + location + " (" + typeof location + ")<br>";
    result += "openTables (let): " + openTables + " (" + typeof openTables + ")<br>";
    result += "isOpen (var): " + isOpen + " (" + typeof isOpen + ")<br>";
    result += "todayOffer (let): " + todayOffer + " (" + typeof todayOffer + ")";

    document.getElementById("var-output").innerHTML = result;
}

function showScopeDemo() {
    var functionVar = "I am function-scoped (var)";

    if (true) {
        var leakedVar = "var escapes the if-block";
        let blockLet = "let stays inside the if-block";
        const blockConst = "const stays inside the if-block";

        var insideBlockText = blockLet + " | " + blockConst;
    }

    let result = "<b>Scope Demonstration</b><br>";
    result += "Global Scope: " + canteenName + "<br>";
    result += "Function Scope: " + functionVar + "<br>";
    result += "Inside if-block: " + insideBlockText + "<br>";
    result += "Outside if-block (var): " + leakedVar + "<br>";
    result += "Outside if-block (let/const): <i>ReferenceError (not accessible outside the block)</i>";

    document.getElementById("var-output").innerHTML = result;
}

// 3. JavaScript Functions
function calculateTotal(price, qty) {
    return price * qty;
}

function applyCouponDiscount(total, code) {
    if (code.toUpperCase() === "RGUKT10") {
        return total * 0.10;
    }
    return 0;
}

function formatBillMessage(itemName, qty, total, discount) {
    let finalAmount = total - discount;
    return "Item: " + itemName + "<br>" +
        "Quantity: " + qty + "<br>" +
        "Subtotal: ₹" + total + "<br>" +
        "Coupon Discount: ₹" + discount.toFixed(2) + "<br>" +
        "Final Bill: <b>₹" + finalAmount.toFixed(2) + "</b>";
}

function runBillFunction() {
    let select = document.getElementById("fn-item");
    let price = Number(select.value);
    let qty = Number(document.getElementById("fn-qty").value);

    if (qty < 1) {
        document.getElementById("fn-output").innerHTML = "Please enter quantity 1 or more.";
        return;
    }

    let total = calculateTotal(price, qty);
    document.getElementById("fn-output").innerHTML =
        "<b>calculateTotal(" + price + ", " + qty + ")</b><br>Total Bill = <b>₹" + total + "</b>";
}

function runCouponFunction() {
    let select = document.getElementById("fn-item");
    let price = Number(select.value);
    let qty = Number(document.getElementById("fn-qty").value);
    let code = document.getElementById("fn-coupon").value.trim();

    if (qty < 1) {
        document.getElementById("fn-output").innerHTML = "Please enter quantity 1 or more.";
        return;
    }

    let total = calculateTotal(price, qty);
    let discount = applyCouponDiscount(total, code);

    let msg = discount > 0
        ? "Coupon <b>RGUKT10</b> applied! Discount: ₹" + discount.toFixed(2)
        : "No valid coupon applied. Try <b>RGUKT10</b> for 10% off.";

    document.getElementById("fn-output").innerHTML =
        "<b>applyCouponDiscount()</b><br>" + msg;
}

function runOrderSummary() {
    let select = document.getElementById("fn-item");
    let itemName = select.options[select.selectedIndex].text;
    let price = Number(select.value);
    let qty = Number(document.getElementById("fn-qty").value);
    let code = document.getElementById("fn-coupon").value.trim();

    if (qty < 1) {
        document.getElementById("fn-output").innerHTML = "Please enter quantity 1 or more.";
        return;
    }

    let total = calculateTotal(price, qty);
    let discount = applyCouponDiscount(total, code);

    document.getElementById("fn-output").innerHTML =
        "<b>Order Summary (combined functions)</b><br>" +
        formatBillMessage(itemName, qty, total, discount);
}

// 4. JavaScript Events
function handleHoverIn() {
    document.getElementById("event-output").innerHTML =
        "<b>mouseover event:</b> Special Offer! Use coupon <b>RGUKT10</b> for 10% off.";
}

function handleHoverOut() {
    document.getElementById("event-output").innerHTML =
        "<b>mouseout event:</b> Mouse moved away from the offer box.";
}

function handleNoteInput(inputEl) {
    let text = escapeHtml(inputEl.value);
    document.getElementById("event-output").innerHTML =
        "<b>input event:</b> You typed \"" + text + "\" (" + inputEl.value.length + " characters)";
}

function handleKeyDown(event) {
    document.getElementById("event-output").innerHTML =
        "<b>keydown event:</b> Key pressed = <b>" + escapeHtml(event.key) + "</b>";
}

function handleDishChange(selectEl) {
    let dishName = selectEl.options[selectEl.selectedIndex].text;
    let price = selectEl.value;
    document.getElementById("event-output").innerHTML =
        "<b>change event:</b> Selected <b>" + dishName + "</b> (₹" + price + ")";
}

function handleEventClick() {
    eventClickCount++;
    document.getElementById("event-output").innerHTML =
        "<b>click event:</b> Button clicked <b>" + eventClickCount + "</b> time(s).";
}

// 5. JavaScript Event Triggers
function inlineTrigger() {
    document.getElementById("trigger-output").innerHTML =
        "<b>Inline HTML Trigger (onclick):</b> Fired directly from the button's <code>onclick</code> attribute.";
}

function handleDoubleClick() {
    document.getElementById("trigger-output").innerHTML =
        "<b>Double-Click Trigger (ondblclick):</b> Fired because you double-clicked the button!";
}

function triggerProgrammatically() {
    let listenerBtn = document.getElementById("listener-btn");
    if (listenerBtn) {
        listenerBtn.click();
        document.getElementById("trigger-output").innerHTML +=
            "<br><i>(Triggered automatically from JS using <code>listenerBtn.click()</code>)</i>";
    }
}

// Attach addEventListener trigger after HTML loads (works because of defer)
var listenerButton = document.getElementById("listener-btn");
if (listenerButton) {
    listenerButton.addEventListener("click", function () {
        document.getElementById("trigger-output").innerHTML =
            "<b>addEventListener Trigger:</b> Fired using <code>addEventListener(\"click\", ...)</code> in JS/script.js.";
    });
}

// 6. JavaScript Popup Boxes
function showAlertBox() {
    alert("Welcome to " + canteenName + "! Use coupon RGUKT10 for 10% off.");
    document.getElementById("popup-output").innerHTML =
        "<b>alert()</b> popup was shown and closed.";
}

function showConfirmBox() {
    let ok = confirm("Do you want to confirm your canteen order?");
    if (ok) {
        document.getElementById("popup-output").innerHTML =
            "<b>confirm()</b> returned <b>true</b>: Order confirmed!";
    } else {
        document.getElementById("popup-output").innerHTML =
            "<b>confirm()</b> returned <b>false</b>: Order cancelled.";
    }
}

function showPromptBox() {
    let name = prompt("Enter your name for the canteen token:");
    if (name !== null && name.trim() !== "") {
        document.getElementById("popup-output").innerHTML =
            "<b>prompt()</b> result: Token created for <b>" + escapeHtml(name.trim()) + "</b>!";
    } else {
        document.getElementById("popup-output").innerHTML =
            "<b>prompt()</b> result: No name entered.";
    }
}

// 7. Food Menu & Shopping Cart
function addToCart(itemName, price) {
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === itemName) {
            cart[i].qty += 1;
            found = true;
            break;
        }
    }

    if (!found) {
        cart.push({ name: itemName, price: price, qty: 1 });
    }

    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}

function renderCart() {
    let cartOutput = document.getElementById("cart-output");
    if (!cartOutput) {
        return;
    }

    if (cart.length === 0) {
        cartOutput.innerHTML = "Your cart is empty. Click \"Add to cart\" on any item above.";
        return;
    }

    let html = "";
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        let itemTotal = cart[i].price * cart[i].qty;
        total += itemTotal;
        html += "<div class='cart-item-row'>" +
            "<span><b>" + escapeHtml(cart[i].name) + "</b> x " + cart[i].qty + " = ₹" + itemTotal + "</span>" +
            "<button type='button' class='remove-btn' onclick='removeFromCart(" + i + ")'>Remove</button>" +
            "</div>";
    }

    html += "<div class='cart-total'>Total: ₹" + total + "</div>";
    cartOutput.innerHTML = html;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add items first.");
        return;
    }

    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].qty;
    }

    let ok = confirm("Place order for ₹" + total + "?");
    if (ok) {
        alert("Order placed successfully! Total bill: ₹" + total);
        clearCart();
    }
}
