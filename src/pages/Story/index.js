import { Outlet, Link } from "react-router-dom";



import { useNavigate } from 'react-router-dom'

const Story = () =>{
const navigate = useNavigate();
const search = (event) => {


 //event.preventDefault(); 
console.log("callled");
      navigate('/filter');
  }

return (
 <>
<h1>Storypage</h1>
 </>
);
};
export default Story;
