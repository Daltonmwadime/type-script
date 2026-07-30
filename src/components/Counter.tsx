// Import React and Component
import React, { Component } from "react";

/*
=========================================
STEP 1:
Define the shape of the component state.

The Counter state has only one property:
- count (number)
=========================================
*/
interface CounterState {
  count: number;
}

/*
=========================================
STEP 2:
This component has no props.

Use {} to indicate that no props are expected.

Component<Props, State>
=========================================
*/
class Counter extends Component<{}, CounterState> {
  /*
  =========================================
  STEP 3:
  TypeScript now knows that count
  must always be a number.
  =========================================
  */
  state: CounterState = {
    count: 0,
  };

  /*
  =========================================
  STEP 4:
  Arrow function automatically keeps "this".

  setState updates the state safely.
  =========================================
  */
  increment = (): void => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  /*
  =========================================
  STEP 5:
  render() returns JSX.
  =========================================
  */
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;