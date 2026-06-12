import './style.scss';

// Initialize Nette Forms on page load
import netteForms from 'nette-forms';
import naja from 'naja';
import * as bootstrap from 'bootstrap-italia';

netteForms.initOnLoad();
naja.initialize({redirect: true,forceRedirect: true,});
window.bootstrap = bootstrap;