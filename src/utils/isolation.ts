const TRIED = 'joseki-practice:ai-reload'
const AUTOMATIC = `coi-controlled-reload-v2:${import.meta.env.BASE_URL}`

// The AI needs the service worker in charge of the page. A forced reload leaves it out, a browser without service workers never has it.
export function reloadBringsAi() {
  try {
    return !!navigator.serviceWorker && !navigator.serviceWorker.controller && !sessionStorage.getItem(TRIED)
  } catch {
    return false
  }
}

export function reloadForAi() {
  try {
    sessionStorage.removeItem(AUTOMATIC)
    sessionStorage.setItem(TRIED, '1')
  } catch (error) {
    console.warn('reload not remembered', error)
  }
  location.reload()
}
