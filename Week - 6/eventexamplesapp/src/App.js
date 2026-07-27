import React, { Component } from 'react';
import CurrencyConvertor from './CurrencyConvertor';

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      counter: 0
    };
  }
  increment = () => {
    this.setState({
      counter: this.state.counter + 1
    });
    this.sayHello();
  };
  decrement = () => {
    this.setState({
      counter: this.state.counter - 1
    });
  };
  sayHello = () => {
    alert("Hello! Memeber 1");
  };
  sayWelcome = (message) => {
    alert(message);
  };
  onPress = () => {
    alert("I was clicked");
  };
  render() {
    return (
      <div>
        <h2>{this.state.counter}</h2>
        <button onClick={this.increment}>
          Increment
        </button>
        <br />
        <button onClick={this.decrement}>
          Decrement
        </button>
        <br />
        <button onClick={() => this.sayWelcome("welcome")}>
          Say Welcome
        </button>
        <br />
        <button onClick={this.onPress}>
          Click on me
        </button>
        <hr />
        <CurrencyConvertor />
      </div>
    );
  }
}

export default App;