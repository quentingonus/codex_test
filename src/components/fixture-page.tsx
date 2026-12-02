import { Component, h } from '@stencil/core';

@Component({ tag: 'fixture-page' })
export class FixturePage {
  render() {
    const heading = window.location.pathname === '/' ? 'Stencil fixture' : 'Stencil guide';
    return <h1>{heading}</h1>;
  }
}
