import {$} from 'execa';
import {PropsWithChildren, useState} from 'react';
import {Box, Text, useInput} from 'ink';
import os from 'os';
import SelectInput from 'ink-select-input';
import BigText from 'ink-big-text';

const Wrapper = ({children}: PropsWithChildren) => (
	<Box borderStyle="round" borderColor="redBright" gap={5} alignItems="center">
		<BigText text="Playground" />
		<Box borderStyle="classic" borderColor="greenBright" children={children} />
	</Box>
);

const Playground = () => {
	const [item, setItem] = useState('');

	const handleSelect = async (item: ItemType) => {
		const {value} = item;

		switch (value) {
			case 'hostname': {
				setItem(`Hostname: ${os.hostname}`);
				break;
			}
			case 'arch': {
				setItem(`Architecture: ${os.arch}`);
				break;
			}
			case 'ls': {
				const {stdout} = await $`ls -laF`;
				setItem(stdout);
				break;
			}
			case 'something': {
				setItem('something awful');
				break;
			}
		}
	};

	useInput((_input, key) => {
		if (item && (key.return || key.escape)) {
			setItem('');
		}
	});

	type ItemType = {
		label: string;
		value: 'hostname' | 'arch' | 'ls' | 'something';
	};

	const items: ItemType[] = [
		{label: 'Show hostname', value: 'hostname'},
		{label: 'Show arch', value: 'arch'},
		{label: 'Show ls', value: 'ls'},
		{label: 'Show something', value: 'something'},
	];

	if (item) {
		return (
			<Wrapper>
				<Text>{item}</Text>
			</Wrapper>
		);
	}

	return (
		<Wrapper>
			<SelectInput items={items} onSelect={handleSelect} />
		</Wrapper>
	);
};

export default Playground;
