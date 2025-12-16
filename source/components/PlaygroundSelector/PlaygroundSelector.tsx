import {useState} from 'react';
import {$} from 'execa';
import os from 'os';
import {Text, useInput} from 'ink';
import SelectInput from 'ink-select-input';


const PlaygroundSelector = () => {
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
		return <Text>{item}</Text>;
	}

	return <SelectInput items={items} onSelect={handleSelect} />;
};

export default PlaygroundSelector;
