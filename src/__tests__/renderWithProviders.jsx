import { ApolloClient, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { apolloClient } from '../graphql/client.js'

export function renderWithProviders(ui, { initialEntries = ['/'] } = {}) {
  const client = new ApolloClient({
    link: apolloClient.link,
    cache: new InMemoryCache({ addTypename: false }),
  })

  return {
    client,
    ...render(
      <ApolloProvider client={client}>
        <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
      </ApolloProvider>,
    ),
  }
}
