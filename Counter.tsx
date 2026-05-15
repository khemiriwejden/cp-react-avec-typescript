import React, { Component } from 'react';

// Étape 1 : Définir un type pour l'état du composant.
interface CounterState {
  count: number;
}

// Étape 2 : Créer une classe React typée avec l'état.
// Le deuxième paramètre générique de Component correspond au type de l'état.
class Counter extends Component<{}, CounterState> {
  // Étape 3 : Initialiser l'état avec la valeur de count.
  state: CounterState = {
    count: 0,
  };

  // Étape 4 : Créer une méthode pour incrémenter le compteur.
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    // Étape 5 : Rendre le JSX et utiliser la méthode d'incrémentation.
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Étape 6 : Exporter le composant en tant que valeur par défaut.
export default Counter;
