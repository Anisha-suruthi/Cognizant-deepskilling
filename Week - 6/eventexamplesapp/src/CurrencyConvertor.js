import React, { Component } from 'react';

class CurrencyConvertor extends Component {

  constructor(props) {
    super(props);

    this.state = {
      amount: '',
      currency: ''
    };
  }

  handleAmountChange = (event) => {
    this.setState({
      amount: event.target.value
    });
  };

  handleCurrencyChange = (event) => {
    this.setState({
      currency: event.target.value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(this.state.amount);
    const currency = this.state.currency.toLowerCase();

    if (currency === 'euro') {

      const convertedAmount = amount * 80;

      alert(
        `Converting to ${currency}\nAmount is ${convertedAmount}`
      );

    } else {

      alert(
        `Converting to ${currency}`
      );

    }
  };

  render() {

    return (
      <div>

        <h1>Currency Convertor!!!</h1>

        <form onSubmit={this.handleSubmit}>

          <label>
            Amount:
          </label>

          <input
            type="number"
            value={this.state.amount}
            onChange={this.handleAmountChange}
          />

          <br />
          <br />

          <label>
            Currency:
          </label>

          <textarea
            value={this.state.currency}
            onChange={this.handleCurrencyChange}
          />

          <br />
          <br />

          <button type="submit">
            Convert
          </button>

        </form>

      </div>
    );
  }
}

export default CurrencyConvertor;