var _ = require('underscore');
// above mentioned underscore it will try to find first in following one by one
// Core module
// File or Folder
// node_module
var result = _.contains([1,2,3], 2);
console.log(result);