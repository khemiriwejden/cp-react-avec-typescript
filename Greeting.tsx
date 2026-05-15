import React from 'react';

// Étape 1 : Définir le type des props attendues par le composant.
// Ici, nous attendons une chaîne de caractères pour le nom.
interface GreetingProps {
  name: string;
}

// Étape 2 : Convertir le composant fonctionnel en Typescript en ajoutant
// le type des props à l'argument de la fonction.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Étape 3 : Renvoyer le JSX avec interpolation du nom.
  return <div>Hello, {name}!</div>;
};

// Étape 4 : Exporter le composant pour l'utiliser ailleurs.
export default Greeting;
