import { memo } from 'react';

const Cards = ({name,product}) => {
  return (
    <div className='card'>
      <h2>{name}</h2>
      <p>hi,{product} its good</p>
      <button>Get to know me</button>
    </div>
  );
};

export default (Cards);