

import './App.css'
import { TableV1 } from './components/TableV1'
import { CreateNewUser } from './components/CreateNewUser'

function App() {
  

  return (
    <>
      <div className='flex justify-center items-center p-5'>
        <div className='flex-5'>
          <h1>Hola mundo</h1>
        </div>
        <div className='flex-1'>
          <CreateNewUser />
        </div>
      </div>
      <TableV1 />
    </>
  )
}

export default App
