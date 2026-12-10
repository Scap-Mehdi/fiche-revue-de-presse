const api = globalThis.browser ?? globalThis.chrome

const titre = document.getElementById('titre')
const domaine = document.getElementById('domaine')
const lien = document.getElementById('lien')
const partager = document.getElementById('partager')
const status = document.getElementById('status')

const aide = 'Ouvrez une page web HTTP ou HTTPS, puis cliquez de nouveau sur Fiche source.'

// Encode chaque composant pour éviter que le titre ou l’URL ajoute des champs au mail.
function creerMailto(titreArticle, hostname, url) {
  const sujet = 'Revue de presse : ' + titreArticle.replace(/[\u0000-\u001f\u007f]+/g, ' ')
  const corps = `Titre : ${titreArticle}\r\nDomaine : ${hostname}\r\nLien : ${url}`
  return `mailto:?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`
}

async function afficherSource() {
  try {
    const [tab] = await api.tabs.query({ active: true, currentWindow: true })
    if (!tab?.url) {
      status.textContent = aide
      return
    }
    const url = new URL(tab.url)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      status.textContent = aide
      return
    }
    const titreArticle = tab.title?.trim() || 'Titre indisponible'
    const mailto = creerMailto(titreArticle, url.hostname, url.href)
    titre.textContent = titreArticle
    titre.href = url.href
    domaine.textContent = url.hostname
    lien.textContent = url.href
    lien.href = url.href
    partager.href = mailto
    partager.removeAttribute('aria-disabled')
    status.textContent = 'Lecture locale. Vérifiez le lien avant de le partager.'
  } catch {
    status.textContent = 'Lecture impossible. ' + aide
  }
}

afficherSource()
