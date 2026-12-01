import { h, render } from 'preact';

render(h('h1', null, location.pathname === '/' ? 'Vite Preact fixture' : 'Preact guide'), document.querySelector('#app'));
