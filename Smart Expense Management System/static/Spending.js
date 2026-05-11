// Draw line chart
function drawLineChart() {
    const canvas = document.getElementById('lineChart');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    fetch('/api/spending')
    .then(res => res.json())
    .then(data => {console.log(data);

        const values = Object.values(data);
        if (values.length === 0) {
            console.log("No data to display");
            return;
        }
    
    const maxValue = Math.max(...values);
    const padding = 30;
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
    ctx.strokeStyle = '#42a5f5';
    ctx.lineWidth = 3;
    ctx.beginPath();

    values.forEach((value, index) => {
        const x = padding + (chartWidth / Math.max(values.length - 1, 1)) * index;
        const y = canvas.height - padding - (value / maxValue) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#42a5f5';
    values.forEach((value, index) => {
        const x = padding + (chartWidth / Math.max(values.length - 1, 1)) * index;
        const y = canvas.height - padding - (value / maxValue) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();
        });
    
});
}
// Create bar chart
function createBarChart() {
     fetch('/api/category_spending')
            .then(res => res.json())
            .then(data => {

    const barChart = document.getElementById('barChart');
    barChart.innerHTML = "";

    const categoryColors = {
        "Food": "#ff6b6b",
        "Transport": "#ffa726",
        "Bills": "#42a5f5",
        "Shopping": "#66bb6a",
        "Health": "#9575cd",
        "Others": "#bdbdbd"
    }
    if (Object.keys(data).length === 0) {
        barChart.innerHTML = "<p>No data available</p>";
        return;
    }
    const max = Math.max(...Object.values(data), 1);
    Object.entries(data).forEach(([name, amount]) => {

        const wrapper = document.createElement('div');
        wrapper.className = 'bar-wrapper';

        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = (amount / max * 100) + '%'; // scale

        bar.style.background = categoryColors[name] || '#ccc';

        const label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = name;

        wrapper.appendChild(bar);
        wrapper.appendChild(label);
        barChart.appendChild(wrapper);
    });
});

}
function loadPrediction() {
            fetch('/api/predict')
            .then(res => res.json())
            .then(data => {
                console.log("Prediction:", data)

                const element = document.querySelector('.prediction-amount');

                if (!element) {
                    console.error("Prediction element not found");
                    return;
                }

                if 
                (data.predicted_next_month_expense) {
                    element.textContent = "Rs" + data.predicted_next_month_expense.toLocaleString();
                } else {
                    element.textContent = "Rs 0";
                }
            })
            .catch(err => console.error("Prediction error:", err));
        }

function goToPrediction() {
    console.log('Next button clicked - Going to Prediction Insights');
    // Redirect to Prediction Insights page
    window.location.href = 'prediction.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    drawLineChart();
    createBarChart();
    loadPrediction();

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