document.querySelector('.flashlight-container').addEventListener('mousemove', (e) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse X position inside container
    const y = e.clientY - rect.top;  // Mouse Y position inside container
    
    container.style.setProperty('--mouse-x', `${x}px`);
    container.style.setProperty('--mouse-y', `${y}px`);
  });

   // Mouse enter for one-time confetti
   flashlightContainer.addEventListener('mouseenter', () => {
    if (confettiPlayed == false) {
      // Play the confetti animation once
      confettiOverlay.style.opacity = '1';
      confettiPlayed = true;
      
      // Hide confetti after animation duration (approx 2-3 seconds)
      setTimeout(() => {
        confettiOverlay.style.opacity = '0';
      }, 5500); // Adjust time to match the length of your GIF
    } 
  });
