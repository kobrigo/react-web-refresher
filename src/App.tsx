import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { GoalsList } from './GoalList/GoalsList';
import { GoalItem } from './types';
import { NewGoal } from './NewGoal/NewGoal';

function App() {
  const [goalsList, setGoalsList]: [ GoalItem[], Function] = useState([
    { id: 'g1', text: 'Finish the course' },
    { id: 'g2', text: 'Learn all about React' },
    { id: 'g3', text: 'Help other students' },
  ]);

  const addNewGoalHandler = (newGoal: GoalItem) => {
    console.log('App.addNewGoalHandler: ', newGoal);
    setGoalsList((prevGoalListState: GoalItem[]) => {
      return [...prevGoalListState, newGoal];
    });
    // goalsList = [...goalsList, newGoal];//.push(newGoal);
  }

  return (
    <div className="App">
      <header className="App-header">
        This is my first React app!
        <NewGoal onAddGoal={addNewGoalHandler} />
        <GoalsList goals={goalsList} />
      </header>
    </div>
  );
}

export default App;
