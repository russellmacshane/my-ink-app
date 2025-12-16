import {useState} from 'react';
import HelloWorld from './components/HelloWorld/index.js';
import Playground from './components/Playground/index.js';

export interface AppProps {
	name: string | undefined;
}

const App = ({name = 'World'}: AppProps) => {
	const [showHelloWorld, setShowHelloWorld] = useState(true);

	if (showHelloWorld) {
		return <HelloWorld name={name} setShowHelloWorld={setShowHelloWorld} />;
	}

	return <Playground />
};

export default App;
