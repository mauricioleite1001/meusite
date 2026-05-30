// SCROLL SUAVE ao clicar nos links do menu
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault()
    const alvo = document.querySelector(this.getAttribute('href'))
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth' })
  })
})

// ANIMAÇÃO SIMPLES — itens aparecem ao rolar a página
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1'
      entry.target.style.transform = 'translateY(0)'
    }
  })
}, { threshold: 0.1 })

// Aplica a animação em todas as seções
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0'
  section.style.transform = 'translateY(20px)'
  section.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
  observer.observe(section)
})