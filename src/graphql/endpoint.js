export const GRAPHQL_ENDPOINT = new URL(
  `${import.meta.env.BASE_URL}graphql`,
  window.location.origin,
).href
