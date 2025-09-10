import React from 'react';
import { Goal } from '../Goal/Goal';
import './GoalList.css'
import { GoalItem } from '../types';
import { NewGoal } from '../NewGoal/NewGoal';

export const GoalsList = (props: { goals: GoalItem[]; }) => {
  return <div>
    <ul className="goals-list-container">
      {
        props.goals.map((goal) => <Goal key={goal.id} title={goal.text} />)
      }
    </ul>
  </div>;
}
