import { CacheNone, useQuery } from '@shopify/hydrogen';
import { pilotProduct } from '../../storefront.mjs';

export default function Product() {
  const { data, error } = useQuery('pilot-product', pilotProduct, { cache: CacheNone() });
  if (error) return <main><h1>Test product unavailable</h1></main>;
  if (!data) return <main><h1>Shopify pilot requires a test store</h1></main>;
  return <main><h1>{data.title}</h1></main>;
}
