// Wait until the page loads
document.addEventListener('DOMContentLoaded', () => {
  // Initialize carousel
  const carousel = document.querySelector('#memorialCarousel');
  if (carousel) {
    // Initialize Bootstrap carousel
    const carouselInstance = new bootstrap.Carousel(carousel, {
      interval: 5000, // Change slide every 5 seconds
      wrap: true, // Enable continuous loop
      touch: true // Enable touch support
    });

    // Generate carousel indicators
    const carouselItems = document.querySelectorAll('#memorialCarousel .carousel-item');
    const indicatorsContainer = document.querySelector('#memorialCarousel .carousel-indicators');
    
    // Clear existing indicators
    indicatorsContainer.innerHTML = '';
    
    // Add indicators for each carousel item
    carouselItems.forEach((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-bs-target', '#memorialCarousel');
      button.setAttribute('data-bs-slide-to', index);
      button.setAttribute('aria-label', `Slide ${index + 1}`);
      if (index === 0) {
        button.classList.add('active');
        button.setAttribute('aria-current', 'true');
      }
      indicatorsContainer.appendChild(button);
    });
  }
  
  // Handle memorial form submission
  const form = document.getElementById('memorialForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault(); // Prevent page reload

      // Get values from form
      const name = document.getElementById('name').value;
      const message = document.getElementById('message').value;
      const imageInput = document.getElementById('image');
      const imageFile = imageInput.files[0]; // gets the uploaded file

      // Create a new element to show the entry
      const newEntry = document.createElement('div');
      newEntry.classList.add('memorial-entry');
      newEntry.innerHTML = `
        <h4>In Memory of ${name}</h4>
        <p>${message}</p>
        ${imageFile ? `<img src="${URL.createObjectURL(imageFile)}" alt="Memorial Image" width="200">` : ''}
      `;

      // Append to section
      const storiesSection = document.getElementById('stories');
      if (storiesSection) {
        storiesSection.appendChild(newEntry);
      }

      // Clear the form
      form.reset();
    });
  }
});


