import './App.css'
import { TextInput } from './components/TextInput/TextInput'

function App() {

  return (
    <>
      <TextInput 
        placeholder='Enter your name'
        label='Name'
        withAsterisk={true}
        description='Enter your name'
      />
    </>
  )
}

export default App
