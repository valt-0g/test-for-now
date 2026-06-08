import { memo, useState } from 'react';

const State = () => {
    const[ count,setCount] = useState(0)
    const increment =()=>{setCount(count+1)}
      const decrement =()=>{setCount(count-1)}
      if (count === -10) {
        setCount(count+10)
        
      }

      const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [submitted, setSubmitted] = useState(false);

const handleSubmit = (e) => {
  e.preventDefault(); // Prevents the page from reloading
  const formData = new FormData(e.target);
  const inpName = formData.get("username");
  const inpEmail = formData.get("usermail")
  // Matches the 'name' attribute below
  setName(inpName);
  setEmail(inpEmail)
};
  return (
    <div>
        <button onClick={increment}>badh number</button>
        <button onClick={decrement}>ghat number</button>
      <h2>{count}</h2>


      <form action="" onSubmit={handleSubmit}>
        <input type="text" name="username" />
        <input type="email" name='usermail' />
        <input type="submit"/>
      </form>
      <h1>{name}, {email}</h1>
    </div>
  );
};

export default memo(State);