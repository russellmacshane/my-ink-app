import {Box} from 'ink';
import BigText from 'ink-big-text';
import PlaygroundSelector from '../PlaygroundSelector/index.js';

const Playground = () => (
	<Box borderStyle="round" borderColor="redBright" gap={5} alignItems="center">
		<BigText text="Playground" />
		<Box borderStyle="classic" borderColor="greenBright">
			<PlaygroundSelector />
		</Box>
	</Box>
);

export default Playground;
