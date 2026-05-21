import './style.scss';

// Initialize Nette Forms on page load
import netteForms from 'nette-forms';
import * as bootstrap from 'bootstrap-italia';

netteForms.initOnLoad();
window.bootstrap = bootstrap;