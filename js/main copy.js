let curIndex = 0;
setInterval(() => {
  const box = document.getElementsByClassName('box-container')[0];
  box.style.transform = `rotateX(${curIndex * -90}deg)`;
  curIndex += 1;
}, 7000)

const maxTiltAngle = 10; // 设置最大倾斜角度

const container = document.getElementsByClassName('tile')[0];
const tile = document.getElementsByClassName('tile')[0];
const boundingRect = container.getBoundingClientRect();
const tilt = event => {
  // 计算鼠标相对于容器的位置
  const relativeX = event.pageX - (boundingRect.left + window.scrollX);
  const relativeY = event.pageY - (boundingRect.top + window.scrollY);
  // 将原点从容器左上角移至容器中心
  const normalizedX = relativeX - boundingRect.width / 2;
  const normalizedY = -(relativeY - boundingRect.height / 2);
  // 计算倾斜角
  const tiltX = normalizedY / (boundingRect.height / 2) * maxTiltAngle;
  const tiltY = normalizedX / (boundingRect.width / 2) * maxTiltAngle;
  // 倾斜
  tile.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
}

const recover = () => {
  // 恢复倾斜
  tile.style.transform = '';
}

container.addEventListener('mousedown', tilt);
container.addEventListener('mouseup', recover);
container.addEventListener('mouseleave', recover);

  const hoverGlare = document.getElementsByClassName('hoverGlare')[0];
  const container1 = document.getElementsByClassName('glare')[0].getBoundingClientRect();


const glare = event => {
    
  // 计算鼠标相对于容器的位置
  const relativeX = event.pageX - (container1.left + window.scrollX);
  const relativeY = event.pageY - (container1.top + window.scrollY);
  // 将原点从容器左上角移至容器中心
  const normalizedX = relativeX - container1.width / 2;
  const normalizedY = relativeY - container1.height / 2;
  // 调整光晕透明度及位置
  hoverGlare.style.opacity = 0.4;
  hoverGlare.style.transform = `translate(${normalizedX}px, ${normalizedY}px) translate(-${container1.width / 2}px, -${container1.height / 2}px)`;
  
}

const resetGlare = () => {
  // 隐藏光晕
  hoverGlare.style.opacity = 0;
}

  const hoverLayer = document.getElementsByClassName('hoverLayer')[0];

  hoverLayer.addEventListener('mousemove', glare);
  hoverLayer.addEventListener('mouseleave', resetGlare);
