import { memo } from 'react';
import '../App.css'
const Greeting = ({name="sejal"}) => {

  return (
    <div >
        
      <h2>hii {name}  </h2>
    </div>
  );
};

export default Greeting;