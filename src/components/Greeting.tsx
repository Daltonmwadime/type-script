// Import React
import React from "react";

/*
=========================================
STEP 1:
Create an interface for the component props.

The Greeting component receives only one prop:
- name (string)

Interfaces describe the shape of an object.
=========================================
*/
interface GreetingProps {
  name: string;
}

/*
=========================================
STEP 2:
Use the interface as the type of the props.

GreetingProps tells TypeScript that this
component MUST receive a string called name.
=========================================
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;