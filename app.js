function initApp() {
  const trialBtn = document.getElementById('trial-btn');
  if (trialBtn) {
    trialBtn.addEventListener('click', () => {
      alert('Thank you for starting your trial!');
    });
  }

  const demoBtn = document.getElementById('demo-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      alert('Demo video playback is starting.');
    });
  }

  const bellBtn = document.getElementById('bell-btn');
  if (bellBtn) {
    bellBtn.addEventListener('click', () => {
      alert('No new notifications.');
    });
  }

  const waitlistForm = document.getElementById('waitlist-form');
  if (waitlistForm) {
    waitlistForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('email-input');
      if (input && input.value) {
        alert('Successfully joined waitlist with: ' + input.value);
        input.value = '';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', initApp);