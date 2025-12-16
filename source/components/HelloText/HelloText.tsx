import {Text} from 'ink';
import BigText from 'ink-big-text';

interface HelloTextProps {
	isBig: boolean;
	text?: string;
}

const HelloText = ({isBig = false, text = 'Hello'}: HelloTextProps) => {
	if (isBig) {
		return <BigText text={text} />;
	}
	return <Text>{text}</Text>;
};

export default HelloText;
