import {describe, it} from '@augment-vir/test';
import {type ChangeObject, diffChars} from 'diff';

function formatDiff(diffs: ChangeObject<string>[]) {
    return diffs
        .map((diff) => {
            const color = diff.added
                ? '\x1b[32m' // green
                : diff.removed
                  ? '\x1b[31m' // red
                  : '\x1b[0m'; // reset
            return [
                color,
                diff.value,
                '\x1b[0m',
            ].join('');
        })
        .join('');
}

describe('formatted diff', () => {
    it('prints', () => {
        throw new Error(formatDiff(diffChars('hello', 'hello there')));
    });
});
