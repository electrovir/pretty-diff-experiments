import {isRuntimeEnv, RuntimeEnv, stringify} from '@augment-vir/common';
import {diffChars, diffLines, type ChangeObject} from 'diff';

export function formatDiff(actual: unknown, expected: unknown): string {
    if (typeof expected === 'string') {
        const diff = diffChars(expected, stringify(actual));
    } else {
        const diff = diffLines(stringify(expected, 4), stringify(actual, 4));
    }
}

enum NodeColor {
    Green = '\x1b[32m',
    Red = '\x1b[31m',
    Reset = '\x1b[0m',
}

function addDiffColors(
    shouldUseLines: boolean,
    changes: ReadonlyArray<ChangeObject<string>>,
): string {
    if (isRuntimeEnv(RuntimeEnv.Node)) {
        if (shouldUseLines) {
            return changes
                .flatMap((change) => {
                    return change.value
                        .split('\n')
                        .map((line) => {
                            if (!line) {
                                return '';
                            }

                            const prefix = change.added ? '+' : change.removed ? '-' : ' ';

                            const color = change.added
                                ? NodeColor.Green
                                : change.removed
                                  ? NodeColor.Red
                                  : NodeColor.Reset;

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
        } else {
            return changes
                .flatMap((change) => {
                    return change.value
                        .split('\n')
                        .map((line) => {
                            if (!line) {
                                return '';
                            }

                            const prefix = change.added ? '+' : change.removed ? '-' : ' ';

                            const color = change.added
                                ? NodeColor.Green
                                : change.removed
                                  ? NodeColor.Red
                                  : NodeColor.Reset;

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
    } else {
    }
}
