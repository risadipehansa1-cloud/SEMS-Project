// Pie chart drawing function
function drawPieChart(canvasId, percentage, color) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 5;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#e8e8e8';
    ctx.fill();

    // Draw colored segment
    const angle = (percentage / 100) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + angle);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
}

function goToBudgetPlan() {
    console.log('Next button clicked - Going to Budget Plan');
    // Redirect to Budget Plan page
    window.location.href = "/budget";
}

// Initialize charts on page load
document.addEventListener('DOMContentLoaded', function() {
    fetch('/monthly-summary')
    .then(res => res.json())
    .then(data => {
        console.log(data);

        const ctx = document.getElementById('pieChart').getContext('2d');

        new CharacterData(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(data),
                datasets: [{
                    data:
                    Object.values(data)
                }]
            }
        });
    });
    // Set canvas size
    const canvases = document.querySelectorAll('.pie-chart');
    canvases.forEach(canvas => {
        canvas.width = 140;
        canvas.height = 140;
    });

    // Draw pie charts with random data
    drawPieChart('foodChart', 65, '#ff6b6b');
    drawPieChart('transportChart', 45, '#ffa726');
    drawPieChart('billsChart', 75, '#42a5f5');
    drawPieChart('shoppingChart', 50, '#66bb6a');
    drawPieChart('healthChart', 40, '#9575cd');
    drawPieChart('othersChart', 55, '#bdbdbd');

    // Generate bar chart
    generateBarChart();

    // Add fade-in animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});