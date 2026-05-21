import fs from "fs-extra";

fs.copy('node_modules/bootstrap-italia/dist/svg/sprites.svg', 'www/bootstrap-italia/dist/svg/sprites.svg')
  .then(() => console.log('Files svg copied successfully!'))
  .catch(err => console.error(err));

  fs.copy('assets/img/', 'www/img/')
  .then(() => console.log('Files assets/img/ copied successfully!'))
  .catch(err => console.error(err));
