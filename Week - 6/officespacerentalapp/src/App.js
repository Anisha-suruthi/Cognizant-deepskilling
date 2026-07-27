import React from 'react';
import './App.css';
import officeImage from './office.png';

function App() {

  const element = "Office Space";

  const jsxatt = (
    <img
      src={officeImage}
      width="25%"
      height="25%"
      alt="Office Space"
    />
  );

  const officeSpaces = [
    {
      Name: "DBS",
      Rent: 50000,
      Address: "Chennai"
    },
    {
      Name: "TCS",
      Rent: 65000,
      Address: "Bangalore"
    },
    {
      Name: "Infosys",
      Rent: 75000,
      Address: "Hyderabad"
    }
  ];

  return (
    <div className="App">

      <h1>{element}, at Affordable Range</h1>

      {jsxatt}

      {
        officeSpaces.map((item) => {

          const rentColor =
            item.Rent <= 60000
              ? "red"
              : "green";

          return (
            <div key={item.Name}>

              <h1>
                Name: {item.Name}
              </h1>

              <h3 style={{ color: rentColor }}>
                Rent: ₹ {item.Rent}
              </h3>

              <h3>
                Address: {item.Address}
              </h3>

            </div>
          );
        })
      }

    </div>
  );
}

export default App;