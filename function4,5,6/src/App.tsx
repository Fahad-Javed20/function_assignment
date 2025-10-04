
import './App.css'
import AverageOfNumbers from './components/AverageOfNumbers'
import CheckNegative from './components/CheckNegative'
import CheckUppercase from './components/CheckUppercase'

function App() {
  
  return (
    <>
      <CheckUppercase char = {'F'}/>
      <AverageOfNumbers num1 = {23} num2 = {33} num3 = {45}/>
      <CheckNegative num = {4}/>
    </>
  )
}

export default App
