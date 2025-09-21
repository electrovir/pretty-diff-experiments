import {stringify} from '@augment-vir/common';
import {type ChangeObject, diffLines} from 'diff';

function formatDiff(changes: ChangeObject<string>[]) {
    return changes
        .flatMap((change) => {
            console.log({change});
            return change.value
                .split('\n')
                .map((line) => {
                    if (!line) {
                        return '';
                    }
                    console.log({line});

                    const prefix = change.added ? '+' : change.removed ? '-' : ' ';

                    const color = change.added
                        ? '\x1b[32m' // green
                        : change.removed
                          ? '\x1b[31m' // red
                          : '\x1b[0m'; // reset
                    return [
                        color,
                        prefix,
                        line,
                        '\x1b[0m',
                    ].join('');
                })
                .join('\n');
        })
        .join('');
}

// console.log(formatDiff(diffChars('hello', 'hello there')));

console.log(
    formatDiff(
        diffLines(
            stringify({a: 'hello there', b: 'goodbye now'}, 4),
            stringify({a: 'hello there'}, 4),
        ),
    ),
);
