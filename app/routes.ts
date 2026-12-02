import { index, route } from '@react-router/dev/routes';

export default [index('home.jsx'), route('health', 'health.js'), route('api/echo', 'echo.js')];
