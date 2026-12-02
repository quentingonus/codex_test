import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';

class FixturePage extends PolymerElement {
  static get properties() {
    return { heading: { type: String } };
  }

  static get template() {
    return html`<main><h1>[[heading]]</h1></main>`;
  }

  connectedCallback() {
    super.connectedCallback();
    this.heading = window.location.pathname === '/' ? 'Polymer fixture' : 'Polymer guide';
  }
}

customElements.define('fixture-page', FixturePage);
