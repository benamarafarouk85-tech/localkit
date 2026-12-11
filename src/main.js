import './style.css';
import './overrides.css';
import { render } from './site.js';
import { initTool } from './tools.js';

const app = document.querySelector('#app');
render(app);
initTool(app);
