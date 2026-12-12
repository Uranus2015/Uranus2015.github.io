const home = document.querySelector('.home');
const about = document.querySelector('.about');
const link1 = document.querySelector('.link1');
const link2 = document.querySelector('.link2');
const navigation = document.querySelector('.nav');
const borderLayer = navigation ? navigation.querySelector('.border-layer') : null;
const borderLayer1 = navigation ? navigation.querySelector('.border-layer1') : null;


function setupNavigationButton(button) {
  if (!button) return;

  const glareBox = button.querySelector('.glare');
  const hoverGlare = button.querySelector('.hoverGlare');
  const clickGlare = button.querySelector('.clickGlare');

  if (glareBox && hoverGlare) {
    button.addEventListener('mousemove', function (event) {
      const rect = glareBox.getBoundingClientRect();
      const relativeX = event.clientX - rect.left;
      const relativeY = event.clientY - rect.top;

      hoverGlare.style.opacity = '0.4';
      hoverGlare.style.transform = `translate(${relativeX - 48}px, ${relativeY - 48}px)`;
      button.style.setProperty('--spotlight-x', `${relativeX}px`);
      button.style.setProperty('--spotlight-y', `${relativeY}px`);
    });

    button.addEventListener('mouseleave', function () {
      hoverGlare.style.opacity = '0';
    });
  }

  if (glareBox && clickGlare) {
    button.addEventListener('mousedown', function (event) {
      if (clickGlare.classList.contains('ripple')) return;

      const rect = glareBox.getBoundingClientRect();
      clickGlare.style.left = `${event.clientX - rect.left - 45}px`;
      clickGlare.style.top = `${event.clientY - rect.top - 45}px`;
      clickGlare.style.opacity = '0.1';
      clickGlare.classList.remove('ripple');
      void clickGlare.offsetWidth;
      clickGlare.classList.add('ripple');
    });

    clickGlare.addEventListener('animationend', function () {
      clickGlare.classList.remove('ripple');
      clickGlare.style.opacity = '0';
    });
  }

  const navigationLink = button.querySelector('a');
  if (navigationLink) {
    button.addEventListener('click', function (event) {
      if (event.button !== 0) return;
      event.preventDefault();
      window.location.assign(navigationLink.href);
    });
  }
}

setupNavigationButton(home);
setupNavigationButton(about);
setupNavigationButton(link1);
setupNavigationButton(link2);

[home, link1, link2, about].forEach((button) => {
  if (!button || !borderLayer) return;

  const targetBorder = button === about ? borderLayer1 : borderLayer;
  if (!targetBorder) return;

  button.addEventListener('mouseenter', function () {
    navigation.classList.remove('is-left-hovered', 'is-about-hovered');
    navigation.classList.add(button === about ? 'is-about-hovered' : 'is-left-hovered');
  });

  button.addEventListener('mousemove', function (event) {
    const rect = targetBorder.getBoundingClientRect();
    const maskX = event.clientX - rect.left - 80;
    const maskY = event.clientY - rect.top - 80;

    targetBorder.style.maskPosition = `${maskX}px ${maskY}px`;
    targetBorder.style.webkitMaskPosition = `${maskX}px ${maskY}px`;
  });

  button.addEventListener('mouseleave', function () {
    navigation.classList.remove('is-button-hovered', 'is-left-hovered', 'is-about-hovered');
  });
});

