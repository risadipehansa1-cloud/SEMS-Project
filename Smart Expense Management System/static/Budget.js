const plan = {
    food:      { pct: 25, color: '#1D9E75' },
    transport: { pct: 10, color: '#378ADD' },
    bill:      { pct: 15, color: '#BA7517' },
    shopping:  { pct: 10, color: '#D4537E' },
    health:    { pct: 10, color: '#7F77DD' },
    savings:   { pct: 20, color: '#639922' }
};

let budgetGenerated = false;

function generateBudget() {
    const income = parseFloat(document.getElementById('income').value);
    if (!income || income <= 0) {
        showToast('Please enter a valid monthly income.');
        return;
    }

    Object.keys(plan).forEach(key => {
        const { pct } = plan[key];
        const amount = Math.round(income * pct / 100);
        document.getElementById(key + '-amt').textContent = 'Rs ' + amount.toLocaleString();
        document.getElementById(key + '-pct').textContent = pct + '% of income';
        document.getElementById(key + '-bar').style.width = pct + '%';
    });

    budgetGenerated = true;
    showToast('Budget generated successfully!');
}

function saveBudget() {
    if (!budgetGenerated) {
        showToast('Please generate a budget first.');
        return;
    }
    showToast('Budget saved! Redirecting to Spending Trends...');
    setTimeout(() => {
        window.location.href = 'spending';
    }, 1500);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

document.getElementById('income').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') generateBudget();
});