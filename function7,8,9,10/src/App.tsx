
import './App.css'
import CheckAlphabet from './components/CheckAlphabet'

import CheckCharacter from './components/checkCharacter'
import CheckVowel from './components/CheckVowel'
import SumOfNTerms from './components/SumOfNTerms'

function App() {
  

  return (
    <>
      <CheckCharacter text = {"Fahad"}/>
      <CheckVowel input = {"a"}/>
      <CheckAlphabet input = {"h"}/>
      <SumOfNTerms numberOfValues = {10}/>
      
    </>
  )
}

export default App
