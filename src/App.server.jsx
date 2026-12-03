import React, { Suspense } from 'react';
import { FileRoutes, Router } from '@shopify/hydrogen';
import renderHydrogen from '@shopify/hydrogen/entry-server';

function App() {
  return <Suspense fallback={null}><Router><FileRoutes /></Router></Suspense>;
}

export default renderHydrogen(App);
