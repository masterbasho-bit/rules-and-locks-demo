import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const { qualifies } = await import(pathToFileURL(resolve(process.argv[2])));
const passed = qualifies(5000, true) && !qualifies(5000, false);
console.log(JSON.stringify({ assertion: 'threshold', status: passed ? 'pass' : 'expected-failure' }));
process.exitCode = passed ? 0 : 1;
