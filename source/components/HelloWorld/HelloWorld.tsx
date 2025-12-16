import {Dispatch, SetStateAction, useState} from 'react';
import {Box, Text} from 'ink';
import SelectInput from 'ink-select-input';
import TextInput from 'ink-text-input';
import HelloText from '../HelloText/index.js';

export interface HelloWorldProps {
	name: string;
	setShowHelloWorld: Dispatch<SetStateAction<boolean>>;
}

const HelloWorld = ({name, setShowHelloWorld}: HelloWorldProps) => {
	const [input, setInput] = useState(name);
	const [showSelect, setShowSelect] = useState(true);
	const [showInput, setShowInput] = useState(false);
	const [isBig, setIsBig] = useState(false);

	const handleSubmit = () => {
		setShowSelect(true);
		setShowInput(false);
	};

	const handleSelect = (item: ItemType) => {
		const {value} = item;

		if (value === 'exit') {
			setShowHelloWorld(false);
			return;
		}

		if (value === 'big') {
			setIsBig(true);
		} else {
			setIsBig(false);
		}

		setShowSelect(false);
		setShowInput(true);
	};

	type ItemType = {label: string; value: 'small' | 'big' | 'exit'};

	const items: ItemType[] = [
		{
			label: 'Show Small Text',
			value: 'small',
		},
		{
			label: 'Show Big Text',
			value: 'big',
		},
		{
			label: 'Go to Playground',
			value: 'exit',
		},
	];

	return (
		<Box
			borderStyle="bold"
			borderColor="blueBright"
			padding={2}
			flexDirection="column"
			justifyContent="flex-start"
			gap={5}
		>
			<Box borderStyle="single" borderColor="redBright">
				<HelloText isBig={isBig} text={`Hello ${input}`} />
			</Box>

			{showSelect && <SelectInput items={items} onSelect={handleSelect} />}

			{showInput && (
				<Box>
					<Box marginRight={1}>
						<Text>Enter your name:</Text>
					</Box>
					<TextInput
						value={input}
						onChange={setInput}
						onSubmit={handleSubmit}
					/>
				</Box>
			)}
		</Box>
	);
};

export default HelloWorld;
