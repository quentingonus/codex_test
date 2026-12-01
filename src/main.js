const app = document.querySelector('#app');
const heading = document.createElement('h1');
heading.textContent = location.pathname === '/' ? 'Vite vanilla fixture' : 'Vanilla guide';
app.append(heading);
