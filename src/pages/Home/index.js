import { Outlet, Link } from "react-router-dom";


const Home = () =>{
return (
<>
	<div id= "title">
      <h1>Routing test</h1>
    <Link to="/story">Click here</Link>
        </div>
</>
);
};
export default Home;
