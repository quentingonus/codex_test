const path = require('node:path');

exports.createPages = ({ actions }) => {
  actions.createPage({
    path: '/deferred/',
    component: path.resolve('src/templates/deferred.jsx'),
    defer: true,
  });
};
