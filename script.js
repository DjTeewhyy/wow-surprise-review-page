// ==========================================
// WOW SURPRISE PACKAGE - SUPABASE CONNECTED (REST API)
// ==========================================

// SUPABASE CONFIGURATION
var SUPABASE_URL = 'https://iprvlmoxypuwyasauvih.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwcnZsbW94eXB1d3lhc2F1dmloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0MjUyNTAsImV4cCI6MjA3ODAwMTI1MH0.p3R1QBzIzfx_vze8aRi27aAn2Ss2I5ctpJyLzlRiUL0';

var reviews = [];
var selectedRating = 0;
var currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    console.log('[INIT] DOM fully loaded');
    initializeApp();
});

function initializeApp() {
    console.log('[INIT] Initializing App...');
    loadReviews();
    setupStarRating();
    setupFormSubmission();
    setupFilterButtons();
    console.log('[READY] App setup complete');
}

// Load reviews from Supabase using REST API
function loadReviews() {
    console.log('[LOAD] Fetching reviews from Supabase...');
    
    fetch(SUPABASE_URL + '/rest/v1/reviews?order=created_at.desc', {
        method: 'GET',
        headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
            'Content-Type': 'application/json'
        }
    })
    .then(function(response) {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(function(data) {
        console.log('[LOAD] Raw data from Supabase:', data);
        
        // Transform Supabase data to match our format
        reviews = data.map(function(review) {
            return {
                id: review.id,
                name: review.customer_name,
                email: review.customer_email,
                packageType: review.service_type || 'General',
                rating: review.rating,
                review: review.review_text,
                date: new Date(review.created_at).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                }),
                timestamp: new Date(review.created_at).getTime()
            };
        });
        
        console.log('[LOAD] Loaded ' + reviews.length + ' reviews from Supabase');
        displayReviews();
        updateStats();
    })
    .catch(function(error) {
        console.error('[LOAD ERROR] Failed to fetch reviews:', error);
        // Fallback to localStorage
        var stored = localStorage.getItem('wowReviews');
        if (stored) {
            reviews = JSON.parse(stored);
            console.log('[LOAD] Loaded from localStorage (fallback)');
            displayReviews();
            updateStats();
        }
    });
}

// Save review to Supabase using REST API
function saveReview(reviewData, callback) {
    console.log('[SAVE] Saving review to Supabase...');
    
    var payload = {
        customer_name: reviewData.name,
        customer_email: reviewData.email,
        rating: reviewData.rating,
        review_text: reviewData.review,
        service_type: reviewData.packageType,
        is_approved: true
    };
    
    fetch(SUPABASE_URL + '/rest/v1/reviews', {
        method: 'POST',
        headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
        },
        body: JSON.stringify(payload)
    })
    .then(function(response) {
        if (!response.ok) {
            throw new Error('Failed to save review');
        }
        return response.json();
    })
    .then(function(data) {
        console.log('[SAVE] Review saved successfully:', data);
        callback(true);
    })
    .catch(function(error) {
        console.error('[SAVE ERROR] Failed to save:', error);
        callback(false);
    });
}

function setupStarRating() {
    console.log('[STAR] Setting up star rating system...');
    var stars = document.querySelectorAll('.star');
    var ratingInput = document.getElementById('rating');
    var starRatingContainer = document.getElementById('starRating');

    if (!stars.length || !ratingInput || !starRatingContainer) {
        console.error('[STAR ERROR] Star rating elements missing!');
        return;
    }

    for (var i = 0; i < stars.length; i++) {
        stars[i].addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));
            ratingInput.value = selectedRating;
            updateStarDisplay();
            console.log('[STAR] Selected rating: ' + selectedRating);
        });

        stars[i].addEventListener('mouseenter', function() {
            var hoverRating = parseInt(this.getAttribute('data-rating'));
            highlightStars(hoverRating);
        });
    }

    starRatingContainer.addEventListener('mouseleave', updateStarDisplay);
}

function highlightStars(rating) {
    var stars = document.querySelectorAll('.star');
    for (var i = 0; i < stars.length; i++) {
        if (i < rating) {
            stars[i].classList.add('active');
        } else {
            stars[i].classList.remove('active');
        }
    }
}

function updateStarDisplay() {
    highlightStars(selectedRating);
}

function setupFormSubmission() {
    var form = document.getElementById('reviewForm');
    if (!form) {
        console.error('[FORM ERROR] Review form not found!');
        return;
    }

    console.log('[FORM] Setting up form submission...');
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        console.log('[FORM] Submit button clicked');

        if (selectedRating === 0) {
            alert('Please select a rating before submitting!');
            console.warn('[FORM WARN] No rating selected.');
            return;
        }

        var name = document.getElementById('name').value.trim();
        var email = document.getElementById('email').value.trim();
        var packageType = document.getElementById('packageType').value;
        var reviewText = document.getElementById('review').value.trim();

        if (!name || !email || !packageType || !reviewText) {
            alert('Please fill all required fields!');
            console.warn('[FORM WARN] Some fields are empty.');
            return;
        }

        var submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        var review = {
            name: name,
            email: email,
            packageType: packageType,
            rating: selectedRating,
            review: reviewText
        };

        console.log('[FORM] Review object created:', review);

        saveReview(review, function(success) {
            if (success) {
                showSuccessMessage();
                resetForm();
                loadReviews(); // Reload from Supabase
                scrollToReviews();
                console.log('[FORM SUCCESS] Review submitted!');
            } else {
                alert('Failed to submit review. Please try again.');
                console.error('[FORM ERROR] Submission failed');
            }
            
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Review';
        });
    });
}

function showSuccessMessage() {
    var successMsg = document.getElementById('successMessage');
    successMsg.style.display = 'block';
    setTimeout(function() {
        successMsg.style.display = 'none';
    }, 5000);
}

function resetForm() {
    document.getElementById('reviewForm').reset();
    selectedRating = 0;
    updateStarDisplay();
    console.log('[FORM] Form reset.');
}

function scrollToReviews() {
    var reviewsList = document.getElementById('reviewsList');
    reviewsList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displayReviews() {
    var reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) {
        console.error('[DISPLAY ERROR] reviewsList not found!');
        return;
    }

    var filteredReviews = reviews;
    if (currentFilter !== 'all') {
        filteredReviews = reviews.filter(function(r) {
            return r.rating === parseInt(currentFilter);
        });
        console.log('[FILTER] Showing ' + filteredReviews.length + ' reviews');
    }

    if (filteredReviews.length === 0) {
        var msg = currentFilter === 'all'
            ? 'No reviews yet. Be the first to share your experience! 🌟'
            : 'No reviews match this filter. 🔍';
        reviewsList.innerHTML = '<div class="no-reviews">' + msg + '</div>';
        console.log('[DISPLAY] No reviews to show.');
        return;
    }

    var html = '';
    for (var i = 0; i < filteredReviews.length; i++) {
        html += createReviewCard(filteredReviews[i]);
    }
    reviewsList.innerHTML = html;
    console.log('[DISPLAY] Rendered ' + filteredReviews.length + ' reviews.');
}

function createReviewCard(review) {
    var filledStars = '';
    var emptyStars = '';
    
    for (var i = 0; i < review.rating; i++) {
        filledStars += '★';
    }
    for (var i = 0; i < (5 - review.rating); i++) {
        emptyStars += '☆';
    }

    return '<div class="review-card" data-id="' + review.id + '">' +
        '<div class="package-type">' + escapeHtml(review.packageType) + '</div>' +
        '<div class="review-header">' +
        '<div class="reviewer-info">' +
        '<span class="reviewer-name">' + escapeHtml(review.name) + '</span>' +
        '<span class="review-date">' + review.date + '</span>' +
        '</div>' +
        '<div class="review-stars">' + filledStars + emptyStars + '</div>' +
        '</div>' +
        '<p class="review-text">' + escapeHtml(review.review) + '</p>' +
        '</div>';
}

function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateStats() {
    var totalReviews = reviews.length;
    document.getElementById('totalReviews').textContent = totalReviews;

    if (totalReviews > 0) {
        var sum = 0;
        for (var i = 0; i < reviews.length; i++) {
            sum += reviews[i].rating;
        }
        var avgRating = sum / totalReviews;
        document.getElementById('averageRating').textContent = avgRating.toFixed(1);
        
        var happyCount = 0;
        for (var i = 0; i < reviews.length; i++) {
            if (reviews[i].rating >= 4) {
                happyCount++;
            }
        }
        var happyCustomers = (happyCount / totalReviews) * 100;
        document.getElementById('happyCustomers').textContent = Math.round(happyCustomers) + '%';
        console.log('[STATS] Updated stats');
    } else {
        document.getElementById('averageRating').textContent = '0.0';
        document.getElementById('happyCustomers').textContent = '0%';
        console.log('[STATS] No reviews yet.');
    }
}

function setupFilterButtons() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) {
        console.warn('[FILTER WARN] No filter buttons found.');
        return;
    }

    console.log('[FILTER] Setting up filter buttons...');
    for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].addEventListener('click', function() {
            var allBtns = document.querySelectorAll('.filter-btn');
            for (var j = 0; j < allBtns.length; j++) {
                allBtns[j].classList.remove('active');
            }
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            displayReviews();
        });
    }
}

console.log('WOW Surprise Package - Supabase Connected (REST API)');