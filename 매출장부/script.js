// 데이터 저장소 (내 휴대폰에 저장)
let sales = JSON.parse(localStorage.getItem('sales')) || [];
let expenses = JSON.parse(localStorage.getItem('expenses')) || [
    {id: 1, name: '88호 월세', price: 100000},
    {id: 2, name: '생활비', price: 3500000}
];

function saveSales() {
    const item = document.getElementById('item-name').value;
    const type = document.getElementById('pay-type').value;
    let price = Number(document.getElementById('price').value);
    const cost = Number(document.getElementById('cost').value);
    
    // 카드 15% 차감
    if(type === 'card') price = price * 0.85;
    // 외환 계산
    if(type === 'fx') {
        const fxAmount = document.getElementById('fx-amount').value;
        const fxRate = document.getElementById('fx-rate').value;
        price = fxAmount * fxRate;
    }

    const margin = price - cost;
    const data = { item, type, price, cost, margin, date: new Date().toISOString() };
    
    sales.push(data);
    localStorage.setItem('sales', JSON.stringify(sales));
    alert('저장되었습니다!');
    location.reload();
}

function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    document.getElementById(id + '-section').style.display = 'block';
    if(id === 'stats') updateStats();
}

// 나머지 집계 및 수정/삭제 기능은 지면상 핵심 로직 위주로 구성했습니다.