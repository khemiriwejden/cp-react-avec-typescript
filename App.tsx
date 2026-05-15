import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';

// Composant principal qui utilise Greeting et Counter.
const App: React.FC = () => {
  return (
    <div>
      <h1>Exercice React TypeScript</h1>
      <Greeting name="Alice" />
      <Counter />
    </div>
  );
};

export default App;
