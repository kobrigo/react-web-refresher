import React, { useState } from 'react';
import './NewGoal.css'
import { GoalItem } from '../types';

export const NewGoal = (props: {onAddGoal:(newGoal: GoalItem) => void }) => {
  let [enteredText, setEnteredText] = useState('');
  const onAddNewGoal = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('onAddNewGoal: ', event);

    const newGoal = {
      id: Math.random().toString(),
      text: enteredText
    };

    setEnteredText('');

    props.onAddGoal(newGoal);
  }

  const onTextChangeHanlder = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('onTextChangeHanlder: ', event.target.value);
    setEnteredText(event.target.value);
  }

  return <div>
    <form className="goals-form" onSubmit={onAddNewGoal}>
      NewGoal:
      <input type="text" value={enteredText} onChange={onTextChangeHanlder} />
      <button type="submit">Add Goal</button>
    </form>
  </div>;
};
