import renderer, { tsx } from '@dojo/framework/core/vdom';

const heading = window.location.pathname === '/' ? 'Dojo fixture' : 'Dojo guide';
const app = renderer(() => <main><h1>{heading}</h1></main>);
app.mount();
