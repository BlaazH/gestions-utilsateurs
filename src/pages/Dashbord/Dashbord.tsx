import { Link, Outlet } from 'react-router-dom'

function Dashboard() {
  return (
    <section> 
      <header>
        <Link className='text-black text-2xl mx-10' to={"/"}>
        Les Nouvelles Vies</Link>
      </header>
      <main className='container mx-auto p-5'>
        <Outlet  />
      </main>
    </section>
  )
}

export default Dashboard;
