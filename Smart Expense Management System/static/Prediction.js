function generatePrediction() {
    const selectedMonth = document.getElementById('monthSelect').value;

    if (!selectedMonth) { 
        alert('Please select a month first!');
        return;
    }

    const loading = document.getElementById('loading');
    Loading.classList.add('active');

    fetch('/api/predict')
        .then(response => response.json())
        .then(data => {

            loading.classList.remove('active');

            const amount = Number(data.predicted_next_month_expense || 0);

            document.getElementById('predictionAmount').textContent =
                `Rs. ${amount.toLocaleString()}`;

            document.getElementById('predictionBadge').textContent =
                "Based on your real spending";

            document.getElementById('predictionText').textContent =
                `This prediction is calculated using your last 3 months of real transaction data.`;

            // Optional: simple animation bars
            animateBars([45, 30, 15, 10]);

        })
        .catch(error => {
            console.error("Error:", error);
            loading.classList.remove('active');
        });
}

function animateBars(values){
    document.getElementById('bar1').style.width = values[0] + '%';
    document.getElementById('bar2').style.width = values[1] + '%';
    document.getElementById('bar3').style.width = values[2] + '%';
    document.getElementById('bar4').style.width = values[3] + '%';
}

function updatePrediction(month) {
    const data = predictionData[month];
    
    // Update prediction amount and text
    document.getElementById('predictionAmount').textContent = `Rs. ${data.amount.toLocaleString()}`;
    
    const badge = document.getElementById('predictionBadge');
    const changeText = data.change > 0 ? `↑ ${data.change}% Increase` : `↓ ${Math.abs(data.change)}% Decrease`;
    badge.textContent = changeText;
    badge.className = data.change > 0 ? 'prediction-badge' : 'prediction-badge negative';
    
    document.getElementById('predictionText').textContent = 
        `Based on your spending patterns, you may see ${data.change > 0 ? 'an increase of' : 'a decrease of'} ${Math.abs(data.change)}% in ${month}.`;
    
    // Animate progress bars
    const bars = ['bar1', 'bar2', 'bar3', 'bar4'];
    const contribs = ['contrib1', 'contrib2', 'contrib3', 'contrib4'];
    
    bars.forEach((barId, index) => {
        const bar = document.getElementById(barId);
        const contrib = document.getElementById(contribs[index]);
        
        // Reset first
        bar.style.width = '0%';
        
        // Then animate
        setTimeout(() => {
            bar.style.width = data.contributions[index] + '%';
            contrib.textContent = data.contributions[index] + '%';
        }, 100);
    });

    // Redraw chart
    drawLineChart();
}

// Draw line chart
function drawLineChart() {
    const canvas = document.getElementById('lineChart');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    function loadPrediction(){
    fetch('/api/predict')
    .then(res => res.json())
    .then(data => {
        if (data && 
            predicted_next_month_expense !== undefined){
                Element.textContent = "Rs" + Math.round(data.predicted_next_month_expense).toLocaleString();
        } else {
            Element.textContent = "Rs 0";
        }
    })
    .catch(err => console.error("Prediction error:", err));
}
    const maxValue = 40;
    const padding = 20;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
        const y = padding + (chartHeight / 3) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }

    // Draw line
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();

    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = canvas.height - padding - (value / maxValue) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#333333';
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = canvas.height - padding - (value / maxValue) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();

        // Add white border to points
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

function goToAlerts() {
    console.log('Next button clicked - Going to Alert & Recommendations');
    window.location.href = 'alert.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    drawLineChart();

    // Navigation items interaction
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            console.log('Navigation item clicked:', index);
            
            if (index === 0) {
                window.location.href = 'dashboard.html';
            } else if (index === 1) {
                window.location.href = 'transaction history.html';
            } else if (index === 2) {
                window.location.href = 'bill upload.html';
            } else if (index === 3) {
                window.location.href = 'profile.html';
            }
        });
    });

    // Add fade-in animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);

    // Redraw line chart on window resize
    window.addEventListener('resize', drawLineChart);

});