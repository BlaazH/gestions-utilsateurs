
import { Link } from 'react-router-dom';

function App() {
  
  return (
  <>
  <div className="relative">
  <div className="absolute top-10 left-10 text-2xl uppercase text-white text-center p-4">
    Les Nouvelles Vies
  </div>
</div>
<section className='grid grid-cols-2 mx-auto'>
  <div className='bg-blue-500 text-white-2xl p-4 m-2 rounded-lg shadow-md h-screen flex items-center justify-center'>
    <Link className='text-white text-2xl hover:text-gray-300 border border-white rounded-md p-2' to={"/me/users"}>Users</Link>
  </div>
  <div className='bg-green-500 text-white p-4 m-2 rounded-lg shadow-md h-screen flex items-center justify-center'>
    <Link className='text-white text-2xl hover:text-gray-300 border border-white rounded-md p-2' to={"/me/demandes"}>Demandes</Link>
  </div>

  

  </section>
  </>
  


  );

};

export default App;
