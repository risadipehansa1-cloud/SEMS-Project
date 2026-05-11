// ========================================
// SEMS - Bill Details Page JavaScript
// ========================================

/**
 * Handle form submission
 */
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = {
        storeName: document.getElementById('storeName').value,
        date: document.getElementById('date').value,
        totalAmount: document.getElementById('totalAmount').value,
        category: document.getElementById('category').value
    };
    
    console.log('Bill Data:', formData);
    
    // Add animation effect
    const btn = document.querySelector('.save-btn');
    btn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
        alert('Bill saved successfully! Redirecting to Transaction History...');
        
        // Redirect to Transaction History page
        setTimeout(() => {
            window.location.href = 'transaction history.html';
        }, 100);
    }, 100);
}

/**
 * Initialize page on load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Fade-in animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);

    // Set today's date as default
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    
    // Check if bill data was uploaded (in real app, this would come from file upload)
    // For now, we'll check if there's any data passed from previous page
    // You can implement file OCR/parsing here to auto-fill the form
    
    // Example: Auto-fill from uploaded receipt (placeholder)
    // In a real app, you'd use OCR API to extract data from the uploaded image
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('autoFill') === 'true') {
        // These values would come from OCR/image processing
        document.getElementById('storeName').value = 'Sample Store';
        document.getElementById('totalAmount').value = '1500';
        document.getElementById('category').value = 'food';
    }
});

/**
 * Optional: Add image upload functionality
 */
function handleImageUpload(file) {
    // Placeholder for image upload and OCR processing
    // In a real app, you would:
    // 1. Upload the image to a server
    // 2. Use OCR API (like Tesseract, Google Vision, etc.)
    // 3. Extract text and parse bill data
    // 4. Auto-fill the form fields
    
    console.log('Image uploaded:', file.name);
    
    // Example OCR result processing (placeholder)
    // const ocrData = processOCR(file);
    // document.getElementById('storeName').value = ocrData.storeName;
    // document.getElementById('totalAmount').value = ocrData.amount;
}