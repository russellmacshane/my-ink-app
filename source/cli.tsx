#!/usr/bin/env node
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

const cli = meow(
	`
	Usage
	  $ my-ink-app

	Options
		--name  Your name
		--skip  Skip Hello World

	Examples
	  $ my-ink-app --name=Jane
	  Hello Jane

	  $ my-ink-app --skip
	  <...Enter Playground...>
`,
	{
		importMeta: import.meta,
		flags: {
			name: {
				type: 'string',
			},
			skip: {
				type: 'boolean',
			},
		},
	},
);

render(<App name={cli.flags.name} skipHelloWorld={cli.flags.skip} />);
