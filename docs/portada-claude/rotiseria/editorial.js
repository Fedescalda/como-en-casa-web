const hero = document.querySelector('.hero')
const heroMedia = document.querySelector('.hero-window')
const story = document.querySelector('.story')
const chapters = [...document.querySelectorAll('[data-chapter]')]
const shots = [...document.querySelectorAll('[data-shot]')]
const marks = [...document.querySelectorAll('.marks i')]
const preference = matchMedia('(prefers-reduced-motion: reduce)')
let frame = 0
let active = -1
function paint() {
  frame = 0
  if (preference.matches) return
  const height = window.innerHeight
  const bounds = hero.getBoundingClientRect()
  if (bounds.bottom > 0) {
    const progress = Math.max(0, Math.min(1, -bounds.top / bounds.height))
    heroMedia.style.setProperty('--scale', (1.04 + progress * .11).toFixed(3))
    heroMedia.style.setProperty('--shift', (progress * 10).toFixed(1) + 'px')
  }
  const point = height * .63
  let current = 0
  for (const [index, chapter] of chapters.entries()) {
    if (chapter.getBoundingClientRect().top <= point) current = index
  }
  if (current !== active) {
    shots.forEach((shot, index) => shot.classList.toggle('active', index === current))
    marks.forEach((mark, index) => mark.classList.toggle('active', index === current))
    active = current
  }
}
function queue() {
  if (!frame && !preference.matches) frame = requestAnimationFrame(paint)
}
function configure() {
  story.classList.toggle('enhanced', !preference.matches)
  if (!preference.matches) queue()
}
preference.addEventListener('change', configure)
window.addEventListener('scroll', queue, {passive:true})
window.addEventListener('resize', queue)
configure()

const oven = document.querySelector('[data-oven]')
const toggle = document.querySelector('[data-oven-toggle]')
if (oven.canPlayType('video/mp4; codecs="avc1.4D401E"')) {
  toggle.hidden = false
  function updateControl() {
    toggle.textContent = oven.ended ? 'Volver a ver' : oven.paused ? 'Ver video' : 'Pausar video'
  }
  function tryPlay() {
    if (oven.ended) oven.currentTime = 0
    oven.muted = true
    oven.play().catch(updateControl)
  }
  toggle.addEventListener('click', () => oven.paused || oven.ended ? tryPlay() : oven.pause())
  oven.addEventListener('playing', () => {
    oven.classList.add('ready')
    updateControl()
  })
  oven.addEventListener('pause', updateControl)
  oven.addEventListener('ended', updateControl)
  oven.addEventListener('error', () => {
    oven.classList.remove('ready')
    toggle.hidden = true
  }, true)
  preference.addEventListener('change', () => { if (preference.matches) oven.pause() })
  if (!preference.matches) tryPlay()
}
