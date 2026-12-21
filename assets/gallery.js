// 只在手动切换时更换图像、说明和对应的项目链接
const frames = document.querySelectorAll('.slide')
const controls = document.querySelector('.controls')
let current = 0
function showFigure(step) {
  frames[current].hidden = true
  current = (current + step + frames.length) % frames.length
  const frame = frames[current]
  frame.hidden = false
  document.querySelector('.viewer small').textContent = 'Fig. ' + String(current + 1).padStart(2, '0')
  document.querySelector('.viewer figcaption span').textContent = frame.dataset.caption
}
controls.hidden = frames.length < 2
controls.firstElementChild.onclick = () => showFigure(-1)
controls.lastElementChild.onclick = () => showFigure(1)
