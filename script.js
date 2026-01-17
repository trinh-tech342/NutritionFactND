const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwQsTUTO3H_Ba7xp_B8a5xv7KOynH7rfAVwN4zSSkXm7B5H8lFvInro_oHPJ8Nx8LGN/exec";

document.getElementById('nutritionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.innerText = "Đang lưu...";
    submitBtn.disabled = true;

    const formData = {
        foodName: document.getElementById('foodName').value,
        calories: document.getElementById('calories').value,
        protein: document.getElementById('protein').value,
        carbs: document.getElementById('carbs').value,
        fat: document.getElementById('fat').value
    };

    // Gửi dữ liệu tới Google Apps Script
    fetch(WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify(formData)
    })
    .then(res => {
        alert("Dữ liệu đã được lưu!");
        document.getElementById('nutritionForm').reset();
        fetchData(); // Cập nhật lại bảng
    })
    .catch(err => console.error(err))
    .finally(() => {
        submitBtn.innerText = "Lưu dữ liệu";
        submitBtn.disabled = false;
    });
});

async function fetchData() {
    const response = await fetch(`${WEB_APP_URL}?action=getLatest`);
    const data = await response.json();
    const tbody = document.getElementById('dataBody');
    tbody.innerHTML = '';

    data.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row[1]}</td>
            <td><strong>${row[2]}</strong></td>
            <td>${row[3]}g</td>
            <td>${row[4]}g</td>
            <td>${row[5]}g</td>
        `;
        tbody.appendChild(tr);
    });
}

// Gọi dữ liệu khi tải trang
window.onload = fetchData;
