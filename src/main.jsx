import { ApolloProvider } from '@apollo/client/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { apolloClient } from './graphql/client.js'

async function iniciarAplicacion() {
  const mocksHabilitados =
    import.meta.env.DEV || import.meta.env.VITE_MSW_ENABLED !== 'false'

  if (mocksHabilitados) {
    const { worker } = await import('./mocks/browser.js')

    await worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
        options: { scope: import.meta.env.BASE_URL },
      },
    })
  }

  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter basename={basename}>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </StrictMode>,
  )
}

iniciarAplicacion().catch((error) => {
  console.error('No se pudo iniciar la aplicación:', error)
  document.getElementById('root').textContent =
    'No se pudo iniciar la aplicación. Revisa la consola.'
})
