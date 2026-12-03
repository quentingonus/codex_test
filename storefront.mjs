import { env } from 'node:process';

const query = `
  query PilotProduct($handle: String!) {
    product(handle: $handle) { title }
  }
`;

export async function pilotProduct() {
  const { DEPLOYNEST_SHOPIFY_STOREFRONT_URL: url, SHOPIFY_STOREFRONT_TOKEN: token, SHOPIFY_PRODUCT_HANDLE: handle } = env;
  if (!url && !token) return null;
  if (!url || !token || !handle) throw new Error('The Shopify pilot needs a relay, token, and product handle.');
  const response = await fetch(url, {
    method: 'POST', signal: AbortSignal.timeout(9000),
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token },
    body: JSON.stringify({ query, operationName: 'PilotProduct', variables: { handle } }),
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error('The Storefront API request failed.');
  }
  const result = await response.json();
  if (result.errors?.length || typeof result.data?.product?.title !== 'string' || !result.data.product.title.trim()) {
    throw new Error('The test product did not resolve from the Storefront API.');
  }
  return result.data.product;
}
