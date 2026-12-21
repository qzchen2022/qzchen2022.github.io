// 动图只在进入视口后加载。离开视口后还原海报，用户主动停止则保持静止。
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const sync = new Map()
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) sync.get(entry.target)(entry.isIntersecting)
})
for (const figure of document.querySelectorAll('.loop')) {
  const img = figure.querySelector('img')
  const button = figure.querySelector('button')
  if (!button) continue
  const still = img.src
  const gif = figure.querySelector('a').href
  let visible = false
  let enabled = !reduced.matches
  function update(inView) {
    visible = inView
    const play = visible && enabled
    const source = play ? gif : still
    if (img.src !== source) img.src = source
    button.textContent = play ? 'Stop' : 'Play'
    button.setAttribute('aria-label', button.textContent + ' · ' + img.alt)
  }
  button.onclick = () => {
    enabled = !enabled
    update(true)
  }
  reduced.addEventListener('change', () => {
    enabled = !reduced.matches
    update(visible)
  })
  button.hidden = false
  sync.set(figure, update)
  observer.observe(figure)
}

// 透明图在同一浅色底上放大，窄屏可左右滑动查看细节。
const enlarged = document.querySelector('#enlarged')
if (enlarged?.showModal) {
  const full = enlarged.querySelector('img')
  for (const link of document.querySelectorAll('.detail a, .loop > a[href$=".webp"]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      full.src = link.href
      full.alt = link.getAttribute('aria-label') || link.querySelector('img').alt
      enlarged.showModal()
      full.parentElement.scrollTo(0, 0)
    })
  }
  enlarged.addEventListener('click', event => {
    if (event.target === enlarged) enlarged.close()
  })
}
