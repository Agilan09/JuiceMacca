const API_URL = 'https://script.google.com/macros/s/AKfycbwFtl7SeEic924SWdUKhhS-cLS4bt4A-CZ9yneWqZxQsWTCDJ2YztUEw6zew7GJ24cW4A/exec';
const API_URL_2 = 'https://script.google.com/macros/s/AKfycbyUnA5tgjts8UAiF4ZYahtoQuOJ2JwyiwMyga8GYHr488FCIqqMS5q2aASSUMsf-gf02A/exec';

const drinks = [

// Coconut Series
    { id: 1, name: 'Original Coco', price: 5.00, category: 'coconut' },
    { id: 2, name: 'Passion Coco', price: 6.00, category: 'coconut' },
    { id: 3, name: 'Melon Coco', price: 6.00, category: 'coconut' },
    { id: 4, name: 'Kiwi Coco', price: 6.00, category: 'coconut' },
    { id: 5, name: 'Berry Coco', price: 6.00, category: 'coconut' },
    { id: 6, name: 'Mango Coco', price: 6.00, category: 'coconut' },
    { id: 7, name: 'Pine Coco', price: 6.00, category: 'coconut' },
    { id: 8, name: 'Strawberry Coco', price: 6.00, category: 'coconut' },
    { id: 9, name: 'Lychee Coco', price: 6.00, category: 'coconut' },
    { id: 10, name: 'Grape Coco', price: 6.00, category: 'coconut' },

    
    // Sugarcane Series
    { id: 11, name: 'Original Cane', price: 5.00, category: 'Sugarcane' },
    { id: 12, name: 'Kiwi Cane', price: 6.00, category: 'Sugarcane' },
    { id: 13, name: 'Pine Cane', price: 6.00, category: 'Sugarcane' },
    { id: 14, name: 'Melon Cane', price: 6.00, category: 'Sugarcane' },
    { id: 15, name: 'Lychee Cane', price: 6.00, category: 'Sugarcane' },
    { id: 16, name: 'Mango Cane', price: 6.00, category: 'Sugarcane' },
    { id: 17, name: 'Berry Cane', price: 6.00, category: 'Sugarcane' },
    { id: 18, name: 'Strawberry Cane', price: 6.00, category: 'Sugarcane' },
    { id: 19, name: 'Passion Cane', price: 6.00, category: 'Sugarcane' },
    { id: 20, name: 'Grape Cane', price: 6.00, category: 'Sugarcane' },

    // Signature Drinks
    { id: 9, name: 'Jiwang Coco', price: 8.00, category: 'Signature' },
    { id: 10, name: 'Jiwang Cane', price: 8.00, category: 'Signature' },

    // Cococnut Lassi
    
    { id: 21, name: 'Mango Lassi', price: 9.00, category: 'Lassi' },
    { id: 22, name: 'Strawberry Lassi', price: 9.00, category: 'Lassi' },
    { id: 23, name: 'Original Lassi', price: 9.00, category: 'Lassi' },

    // Shakes
    { id: 24, name: 'Original Shake', price: 10.00, category: 'Shake' },
    { id: 25, name: 'B/S/M Shake', price: 11.00, category: 'Shake' },
    { id: 26, name: 'Chocolate Coco Shake', price: 12.00, category: 'Shake' },
   
/*
{ id: 1, name: 'Original Coco', price: 5.00 },
{ id: 2, name: 'Coco Passion', price: 6.00 },
{ id: 3, name: 'Coco Melon', price: 6.00 },
{ id: 4, name: 'Coco Kiwi', price: 6.00 },
{ id: 5, name: 'Coco Berry', price: 6.00 },
{ id: 6, name: 'Coco Mango', price: 6.00 },
{ id: 7, name: 'Coco Pine', price: 6.00 },
{ id: 8, name: 'Coco Strawberry', price: 7.00 },
{ id: 9, name: 'Coco Lychee', price: 7.00 },
{ id: 10, name: 'Coco Grape', price: 7.00 },
*/
];

let basket = []; // This holds the items for the current customer

const drinksDiv = document.getElementById('drinks');
//const summary = document.getElementById('summary');




// 1. GENERATE MENU BUTTONS
/*drinks.forEach(d => {
    const btn = document.createElement('button');
    btn.className = "drink-btn";
    btn.innerHTML = `${d.name}<br><strong>$${d.price.toFixed(2)}</strong>`;
    btn.onclick = () => addSale(d);
    drinksDiv.appendChild(btn);
});
*/

drinks.forEach(d => {
    /*
    const btn = document.createElement('button');
    btn.className = "drink-btn";
    btn.innerHTML = `${d.name}<br><strong>$${d.price.toFixed(2)}</strong>`;
    btn.onclick = () => addToBasket(d); // Changed from addSale to addToBasket
    drinksDiv.appendChild(btn);
    */
   const btn = document.createElement('button');
    
    // 1. Assign the shared class + the specific category color class
    btn.className = `drink-btn btn-${d.category}`; 
    
    btn.innerHTML = `${d.name}<br>RM${d.price.toFixed(2)}`;
    btn.onclick = () => addToBasket(d);

    // 2. Find the specific container for this category
    const container = document.getElementById(`${d.category}-series`);
    
    // 3. Put the button in that container
    if (container) {
        container.appendChild(btn);
    }
});


// 2. ADD TO BASKET (Local only, doesn't send to Google yet)
function addToBasket(drink) {
    const qtyInput = document.getElementById('qty').value;
    const qty = parseInt(qtyInput) || 1;
    
    // Add the item to our list
    basket.push({
        id: drink.id,
        name: drink.name,
        price: drink.price,
        quantity: qty,
        total: drink.price * qty
    });

    renderBasket();
    //document.getElementById('qty').value = 1; // Reset quantity box to 1
    qtyInput.value = 1; // Reset to 1
}

// 3. SHOW BASKET ON SCREEN
function renderBasket() {
    const list = document.getElementById('basketList');
    const totalDisplay = document.getElementById('basketTotal');
    list.innerHTML = ""; // Clear current display
    
    let grandTotal = 0;

    if (basket.length === 0) {
        list.innerHTML = '<li style="color: gray;">Basket is empty</li>';
    } else {
        basket.forEach((item, index) => {
            grandTotal += item.total;
            const li = document.createElement('li');
            li.innerHTML = `
                ${item.quantity}x ${item.name} - RM${item.total.toFixed(2)}
                <button onclick="removeFromBasket(${index})">❌</button>`;
            list.appendChild(li);
        });
    }
    
    totalDisplay.innerText = `RM${grandTotal.toFixed(2)}`;
}

// 4. REMOVE ITEM (If you make a mistake)
function removeFromBasket(index) {
    basket.splice(index, 1);
    renderBasket();
}


async function submitOrder() {
    if (basket.length === 0) return;
    
    const summary = document.getElementById('summary');
    summary.innerText = "⏳ Sending Order...";

    try {
        // ONE fetch for the WHOLE basket
        await fetch(API_URL_2, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify({
                items: basket, // Send the full list
                payment: document.getElementById('paymentMethod').value
            })
        });

        basket = [];
        renderBasket();
        summary.innerText = "✅ Order Saved !";
    } catch (e) {
        summary.innerText = "❌ Error! Try again.";
    }
    await loadMonthlySalesChart();
}




// 3. FETCH REPORT BY DATE

async function fetchReport() {
    const summary = document.getElementById('summary');
    const reportDate = document.getElementById('reportDate').value;

    if (!reportDate) {
        summary.innerText = "Please select a date.";
        return;
    }

    summary.innerText = "⏳ Loading report...";

    try {
        const response = await fetch(API_URL_2);

        if (!response.ok) {
            throw new Error("Unable to retrieve sales data.");
        }

        const allSales = await response.json();

        let dailyTotal = 0;
        let itemCounts = {};

        allSales.forEach(row => {
            // Compare dates in yyyy-MM-dd format
            const saleDate = row[0];

            if (saleDate === reportDate) {
                dailyTotal += Number(row[5]) || 0;

                const drinkName = row[2];
                const quantity = Number(row[4]) || 0;

                itemCounts[drinkName] =
                    (itemCounts[drinkName] || 0) + quantity;
            }
        });

        const topProduct = Object.keys(itemCounts).reduce(
            (a, b) => itemCounts[a] > itemCounts[b] ? a : b,
            "None"
        );

        document.getElementById('dayTotal').innerText =
            `RM${dailyTotal.toFixed(2)}`;

        document.getElementById('bestSeller').innerText =
            topProduct;

        summary.innerText = "✅ Report Updated.";

    } catch (error) {
        console.error("Report error:", error);
        summary.innerText = "❌ Failed to load data. Check Apps Script.";
    }
}




let monthlyChart = null;

async function loadMonthlySalesChart() {
    try {
        const response = await fetch(API_URL_2);

        if (!response.ok) {
            throw new Error("Could not load sales data");
        }

        const allSales = await response.json();

        if (!Array.isArray(allSales)) {
            throw new Error("Invalid sales data returned by Apps Script");
        }

        // Calculate monthly revenue
        const monthlySales = {};

        allSales.forEach(row => {
            const saleDate = String(row[0]);
            const month = saleDate.substring(0, 7);

            const revenue = Number(row[5]) || 0;

            if (/^\d{4}-\d{2}$/.test(month)) {
                monthlySales[month] =
                    (monthlySales[month] || 0) + revenue;
            }
        });

        // Sort months chronologically
        const months = Object.keys(monthlySales).sort();

        const labels = months.map(month => {
            const [year, monthNumber] = month.split("-");

            return new Date(
                Number(year),
                Number(monthNumber) - 1
            ).toLocaleDateString("en-MY", {
                month: "short",
                year: "numeric"
            });
        });

        const values = months.map(month => monthlySales[month]);

        // Calculate total revenue
        const totalRevenue = values.reduce(
            (sum, value) => sum + value, 0
        );

        // Display total revenue
        const totalSalesElement =
            document.getElementById("totalSales");

        if (totalSalesElement) {
            totalSalesElement.innerText =
                `RM ${totalRevenue.toFixed(2)}`;
        }

        const canvas =
            document.getElementById("monthlySalesChart");

        if (!canvas) {
            throw new Error("Monthly sales chart canvas not found");
        }

        const ctx = canvas.getContext("2d");

        // Remove previous chart
        if (monthlyChart) {
            monthlyChart.destroy();
        }
        console.log("Chart.js version:", Chart.version);
        console.log("Monthly labels:", labels);
        console.log("Monthly revenue:", values);
        // Create revenue chart
        monthlyChart = new Chart(ctx, {
            type: "bar",

            data: {
                labels: labels,

                datasets: [{
                    label: "Monthly Revenue (RM)",
                    data: values,
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: true
                    },

                    title: {
                        display: true,
                        text: "Monthly Sales Revenue (RM)"
                    },

                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return "Revenue: RM " +
                                    context.parsed.y.toFixed(2);
                            }
                        }
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,

                        title: {
                            display: true,
                            text: "Revenue (RM)"
                        },

                        ticks: {
                            callback: function(value) {
                                return "RM " + value;
                            }
                        }
                    },

                    x: {
                        title: {
                            display: true,
                            text: "Month"
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Monthly chart error:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadMonthlySalesChart();
});
