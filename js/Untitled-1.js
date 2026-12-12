// ...existing code...
const hoverGlare = document.querySelector('.hoverGlare');

const glare = event => {
  const layer = event.currentTarget;
  const rect = layer.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const normalizedX = x - rect.width / 2;
  const normalizedY = y - rect.height / 2;

  hoverGlare.style.opacity = '0.4';
  hoverGlare.style.transform =
    `translate(${normalizedX}px, ${normalizedY}px) translate(-${rect.width / 2}px, -${rect.height / 2}px)`;
};

const resetGlare = () => {
  hoverGlare.style.opacity = '0';
};

document.querySelectorAll('.hoverLayer, .front, .top, .back, .bottom').forEach(layer => {
  layer.addEventListener('mousemove', glare);
  layer.addEventListener('mouseleave', resetGlare);
});

// ...existing code...