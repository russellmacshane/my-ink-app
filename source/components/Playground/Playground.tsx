import {PropsWithChildren, useState} from 'react';
import {Box, Text} from 'ink';
import os from 'os';
import SelectInput from 'ink-select-input';

const Wrapper = ({children}: PropsWithChildren) => (
	<Box borderStyle="single" borderColor="blueBright">
		{children}
	</Box>
);

const Playground = () => {
	const [hostname, setHostname] = useState('');
	const [arch, setArch] = useState('');
	const [something, setSomething] = useState('');

	const handleSelect = (item: ItemType) => {
		const {value} = item;

		switch (value) {
			case 'hostname': {
				setHostname(os.hostname);
				break;
			}
			case 'arch': {
				setArch(os.arch);
				break;
			}
			case 'something': {
				setSomething(os.homedir);
				break;
			}
		}
	};

	type ItemType = {label: string; value: 'hostname' | 'arch' | 'something'};

	const items: ItemType[] = [
		{label: 'Show hostname', value: 'hostname'},
		{label: 'Show arch', value: 'arch'},
		{label: 'Show something', value: 'something'},
	];

	if (hostname) {
		return (
			<Wrapper>
				<Text>Host: {hostname}</Text>
			</Wrapper>
		);
	}

	if (arch) {
		return (
			<Wrapper>
				<Text>Architecture: {arch}</Text>
			</Wrapper>
		);
	}

	if (something) {
		return (
			<Wrapper>
				<Text>Something: {something}</Text>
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
