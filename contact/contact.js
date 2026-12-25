
// Hamburger and dropdown menu handling
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const links = document.querySelectorAll('#nav-links li a'); // Select all the links in the dropdown

// Get the navbar height dynamically
const navbarHeight = document.querySelector('header').offsetHeight;

// Toggle dropdown when hamburger is clicked
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  
  // Toggle between hamburger and X icon
  const icon = hamburger.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

// Close dropdown when any link is clicked
links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    
    // Reset hamburger icon to bars
    const icon = hamburger.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-times');
  });
});

// Handle navigation to sections
links.forEach(link => {
  link.addEventListener('click', function(event) {
    // Only prevent default behavior if the link has a data-section attribute
    const targetSectionId = this.dataset.section;
    
    if (targetSectionId) {
      event.preventDefault(); // Prevent default link behavior only for links with data-section

      if (targetSectionId === "contact") {
        if (window.location.pathname.includes("about.html")) {
          const contactSection = document.getElementById('contact');
          if (contactSection) {
            // Calculate scroll position with offset for navbar
            const targetPosition = contactSection.offsetTop - navbarHeight;
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        } else {
          // If not on about.html, redirect to index.html and go to the contact section
          window.location.href = `../index.html#${targetSectionId}`;
        }
      } else {
        // For other sections like experience, projects, etc.
        const targetSection = document.getElementById(targetSectionId);
        if (targetSection) {
          const targetPosition = targetSection.offsetTop - navbarHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        } else {
          // Redirect to index.html with the target section anchor if not found on about.html
          window.location.href = `../index.html#${targetSectionId}`;
        }
      }
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  // Handle select element color change
  const selectElement = document.querySelector('.form-container select');
  selectElement.addEventListener('change', function() {
    selectElement.style.color = 'white';
  });

  // Handle the "Other" subject input display
  const subjectSelect = document.getElementById('subject');
  const otherInput = document.getElementById('other-input');
  const otherOption = [...subjectSelect.options].find(option => option.value === 'Other');
  
  subjectSelect.addEventListener('change', function () {
    if (subjectSelect.value === 'Other') {
      otherOption.text = 'Other:';
      otherInput.style.display = 'block';
      otherInput.focus();
      otherInput.required = true;  // Make "Other" input required
    } else {
      otherOption.text = 'Other';
      otherInput.style.display = 'none';
      otherInput.required = false;  // Remove required attribute
    }
  });

  // Custom form validation
  function validateForm() {
    const form = document.getElementById('contact-form');
    if (!form.checkValidity()) {
      form.reportValidity(); // Native browser validation error display
      return false;
    }
    return true;
  }

  // Handle form submission
  document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Validate the form before proceeding
    if (!validateForm()) {
      return; // Stop submission if the form is invalid
    }

    sendMessage();
  });
});

// Opens the visitor's own email app with the message filled in, addressed to you
function sendMessage() {
  const value = id => document.getElementById(id).value.trim();
  const subject = value('subject') === 'Other' ? value('other-input') : value('subject');
  const body = `${value('message')}\n\nFrom: ${value('name')} (${value('email')})`;
  window.location.href = `mailto:${MY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
