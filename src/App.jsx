
import './App.css'
import Users from './Components/Users'



const userPromise = fetch('http://localhost:3000/users').then(res => res.json());


function App() {

  return (
    <>
      
      <h1>user manage ment system</h1>
      <Users usersPromise={userPromise}></Users>
      
    </>
  )
}

export default App
