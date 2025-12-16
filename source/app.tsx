import {useState} from 'react';
import HelloWorld from './components/HelloWorld/index.js';
import Playground from './components/Playground/index.js';

export interface AppProps {
	name: string | undefined;
	skipHelloWorld?: boolean;
}

const App = ({name = 'World', skipHelloWorld = false}: AppProps) => {
	const [showHelloWorld, setShowHelloWorld] = useState(!skipHelloWorld);

	if (showHelloWorld) {
		return <HelloWorld name={name} setShowHelloWorld={setShowHelloWorld} />;
	}

	return <Playground />;
};

export default App;
