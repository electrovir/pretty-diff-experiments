import {formatDiff} from './diff.js';

console.log('\nObject ===============');
console.log(formatDiff({a: 'hello there', b: 'goodbye now'}, {a: 'hello there'}));
console.log('\nString ===============');
console.log(formatDiff('hello there why', 'hello what why'));
console.log('\nNumber ===============');
console.log(formatDiff(52, 40));
