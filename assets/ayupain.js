/**
 * AYUPAIN Custom Interactive Functions for Trade Theme
 * Contains product page CRO widgets and homepage animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  initBeforeAfterSlider();
  initVisitorCounter();
  initStockCounter();
  initUrgencyTimer();
  initEstimatedDelivery();
  initScrollAnimations();
});

/* ==========================================================================
   1. Before & After Image Slider
   ========================================================================== */
function initBeforeAfterSlider() {
  const containers = document.querySelectorAll('.comparison-container');
  containers.forEach(container => {
    const sliderBar = container.querySelector('.comparison-slider-bar');
    const afterImage = container.querySelector('.comparison-image-after');
    if (!sliderBar || !afterImage) return;
    
    let isDragging = false;

    const updateSlider = (clientX) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      
      // Bounds clamping
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
      
      sliderBar.style.left = `${percentage}%`;
      afterImage.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    };

    const startDrag = (e) => {
      isDragging = true;
      e.preventDefault();
    };

    const stopDrag = () => {
      isDragging = false;
    };

    const dragMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updateSlider(clientX);
    };

    sliderBar.addEventListener('mousedown', startDrag);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('mousemove', dragMove);

    sliderBar.addEventListener('touchstart', startDrag);
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('touchmove', dragMove);
  });
}

/* ==========================================================================
   2. Live Visitor Counter
   ========================================================================== */
function initVisitorCounter() {
  const countElement = document.getElementById('LiveVisitorCount');
  if (!countElement) return;

  setInterval(() => {
    // Generate organic flux between 85 and 145 visitors
    const current = parseInt(countElement.innerText, 10) || 124;
    const deviation = Math.floor(Math.random() * 9) - 4; // -4 to +4
    let next = current + deviation;
    if (next < 80) next = 80;
    if (next > 150) next = 150;
    countElement.innerText = next;
  }, 4000);
}

/* ==========================================================================
   3. Dynamic Stock Counter
   ========================================================================== */
function initStockCounter() {
  const stockElement = document.getElementById('StockCount');
  const barElement = document.getElementById('StockProgressFill');
  if (!stockElement || !barElement) return;

  let currentStock = parseInt(stockElement.innerText, 10) || 14;

  const interval = setInterval(() => {
    if (currentStock <= 3) {
      clearInterval(interval);
      return;
    }
    
    // 30% chance to drop 1 item every 15 seconds
    if (Math.random() < 0.3) {
      currentStock--;
      stockElement.innerText = currentStock;
      
      // Calculate width percentage (base is 50 bottles)
      const pct = (currentStock / 50) * 100;
      barElement.style.width = `${pct}%`;
    }
  }, 15000);
}

/* ==========================================================================
   4. Urgency Countdown Timer (15 Minutes Rotating Window)
   ========================================================================== */
function initUrgencyTimer() {
  const minutesEl = document.getElementById('TimerMinutes');
  const secondsEl = document.getElementById('TimerSeconds');
  if (!minutesEl || !secondsEl) return;

  let timeLimit = 15 * 60; // 15 mins

  const updateTimerDisplay = () => {
    const m = Math.floor(timeLimit / 60);
    const s = timeLimit % 60;
    minutesEl.innerText = m < 10 ? '0' + m : m;
    secondsEl.innerText = s < 10 ? '0' + s : s;
  };

  updateTimerDisplay();

  const timer = setInterval(() => {
    timeLimit--;
    if (timeLimit < 0) {
      timeLimit = 15 * 60; // reset loop
    }
    updateTimerDisplay();
  }, 1000);
}

/* ==========================================================================
   5. Estimated Delivery Date Calculator (Hinglish copy)
   ========================================================================== */
function initEstimatedDelivery() {
  const deliveryEls = document.querySelectorAll('#EstimatedDeliveryDate');
  if (deliveryEls.length === 0) return;

  const getOrdinalSuffix = (day) => {
    if (day > 3 && day < 21) return 'th';
    switch (day % 10) {
      case 1:  return "st";
      case 2:  return "nd";
      case 3:  return "rd";
      default: return "th";
    }
  };

  const formatDate = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const dayNum = date.getDate();
    
    return `${dayName}, ${monthName} ${dayNum}${getOrdinalSuffix(dayNum)}`;
  };

  const today = new Date();
  
  // Calculate delivery date ranges (e.g. 3-5 days out)
  const minDelivery = new Date();
  minDelivery.setDate(today.getDate() + 3);
  
  const maxDelivery = new Date();
  maxDelivery.setDate(today.getDate() + 5);

  const minStr = formatDate(minDelivery);
  const maxStr = formatDate(maxDelivery);

  deliveryEls.forEach(el => {
    el.innerHTML = `<span style="color: #22C55E; font-weight: 700;">${minStr}</span> aur <span style="color: #22C55E; font-weight: 700;">${maxStr}</span>`;
  });
}

/* ==========================================================================
   6. Scroll Entry Animations (Intersection Observer)
   ========================================================================== */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.05
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ayupain-animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Targets: sections, cards, blocks
  const animateTargets = document.querySelectorAll('.condition-card, .why-card, .ingredient-card, .timeline-step, .benefit-item, .review-card-modern, .comparison-container');
  animateTargets.forEach(target => {
    target.classList.add('ayupain-animate-init');
    observer.observe(target);
  });
}
