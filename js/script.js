// ===================================
// EduLink - JavaScript Functionality
// ===================================

// Toggle Mobile Menu
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      if (nav.style.display === 'flex') {
        nav.style.display = 'none';
      } else {
        nav.style.display = 'flex';
      }
    });
  }

  // Handle Login Form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      if (email && password) {
        alert('تم تسجيل الدخول بنجاح!\nالبريد: ' + email);
        // Here you would normally send the data to the server
      } else {
        alert('الرجاء ملء جميع الحقول المطلوبة');
      }
    });
  }

  // Handle Quiz Form
  const quizForm = document.getElementById('quizForm');
  if (quizForm) {
    quizForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const selectedOption = document.querySelector('input[name="answer"]:checked');
      
      if (selectedOption) {
        const correctAnswer = 'C'; // Artificial Intelligence is the correct answer
        if (selectedOption.value === correctAnswer) {
          alert('إجابة صحيحة! 🎉');
        } else {
          alert('إجابة خاطئة. الإجابة الصحيحة هي: ' + correctAnswer);
        }
      } else {
        alert('الرجاء اختيار إجابة');
      }
    });
  }

  // Handle Discussion Comment Form
  const commentForm = document.getElementById('commentForm');
  if (commentForm) {
    commentForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const commentText = document.getElementById('commentText').value;
      
      if (commentText.trim()) {
        // Create a new comment element
        const commentDiv = document.createElement('div');
        commentDiv.className = 'card';
        commentDiv.style.marginBottom = '1rem';
        commentDiv.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <strong style="color: var(--primary-color);">المستخدم</strong>
            <span style="color: var(--text-light); font-size: 0.9rem;">الآن</span>
          </div>
          <p>${commentText}</p>
        `;
        
        const commentsContainer = document.getElementById('commentsContainer');
        if (commentsContainer) {
          commentsContainer.insertBefore(commentDiv, commentsContainer.firstChild);
        }
        
        // Clear the form
        document.getElementById('commentText').value = '';
        alert('تم إرسال التعليق بنجاح!');
      } else {
        alert('الرجاء إدخال تعليق');
      }
    });
  }

  // Set active navigation link
  const currentLocation = location.pathname;
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentLocation) {
      link.classList.add('active');
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// Utility Functions
function showMessage(message, type = 'info') {
  const messageDiv = document.createElement('div');
  messageDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background-color: ${type === 'success' ? '#22c55e' : type === 'error' ? '#dc2626' : '#3b82f6'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  messageDiv.textContent = message;
  document.body.appendChild(messageDiv);
  
  setTimeout(() => {
    messageDiv.remove();
  }, 3000);
}

// Add CSS animation for message
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
