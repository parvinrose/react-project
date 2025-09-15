  const scrollElements = document.querySelectorAll('.scroll-reveal');

  const elementInView = (el, offset = 100) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) - offset
    );
  };

  const displayScrollElement = (element) => {
    element.classList.add('visible');
  };

  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 100)) {
        displayScrollElement(el);
      }
    });
  };

  window.addEventListener('scroll', () => {
    handleScrollAnimation();
  });

  // Initial check in case element is already in view
  handleScrollAnimation();


  // Scroll animation to fade in features
  const features = document.querySelectorAll('.feature');

  function checkVisibility() {
    const triggerBottom = window.innerHeight * 0.85;

    features.forEach(feature => {
      const featureTop = feature.getBoundingClientRect().top;
      if (featureTop < triggerBottom) {
        feature.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkVisibility);
  window.addEventListener('load', checkVisibility);


  const testimonials = document.querySelectorAll('.testimonial');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1
    });

    testimonials.forEach(testimonial => {
      observer.observe(testimonial);
    });

const imageContainer = document.getElementById('offerImage');

  const scrollWatcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        imageContainer.classList.add('visible');
      }
    });
  }, { threshold: 0.3 });

  scrollWatcher.observe(imageContainer);


// Scroll animation for contact image
const image = document.querySelector('.scroll-fade');

const imager = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.3
});

observer.imager(image);


 // Function to check if an element is visible in viewport
  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.bottom >= 0
    );
  }

  function handleScroll() {
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
      if (isInViewport(feature)) {
        feature.classList.add('visible');
      } else {
        feature.classList.remove('visible'); // optional, for repeat animation
      }
    });
  }

  // Initial check and scroll event listener
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('load', handleScroll);






  function toggleChat() {
    const chatBox = document.getElementById('chatBox');
    chatBox.style.display = chatBox.style.display === 'block' ? 'none' : 'block';
  }

  function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    if (message === '') return;

    const chatBody = document.querySelector('.chat-body');

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.textContent = message;
    userMsg.style.textAlign = 'right';
    userMsg.style.margin = '5px 0';
    chatBody.appendChild(userMsg);

    // Clear input
    input.value = '';

    // Auto scroll
    chatBody.scrollTop = chatBody.scrollHeight;
  }

