import React from 'react';

export function OddPlayers({ IndianTeam }) {
  const [first, ,third, , fifth] = IndianTeam;
  return (
    <div>
      <li>First: {first}</li>
      <li>Third: {third}</li>
      <li>Fifth: {fifth}</li>
    </div>
  );
}
export function EvenPlayers({ IndianTeam }) {
  const [, second, , fourth, , sixth] = IndianTeam;
  return (
    <div>
      <li>Second: {second}</li>
      <li>Fourth: {fourth}</li>
      <li>Sixth: {sixth}</li>
    </div>
  );
}

export function ListofIndianPlayers({ IndianPlayers }) {
  return (
    <div>
      {IndianPlayers.map((player) => (
        <div key={player}>
          <li>Mr. {player}</li>
        </div>
      ))}
    </div>
  );
}