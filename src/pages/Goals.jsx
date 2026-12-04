import { useState } from "react"

export default function Goals() {
  const [goals, setGoals] = useState([]);

  const [title, setTitle] = useState('');
  const [descrtipion, setDescrtipion] = useState('');
  const [finished, setFinished] = useState(false);
  const [addedAt, setAddedAt] = useState('');
  const [updatedAt, setUpdatedAt] = useState('');
  const [endDate, setEndDate] = useState('');
  
  return (
    <main>
      
    </main>
  )
}