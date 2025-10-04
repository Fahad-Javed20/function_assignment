import "./App.css";
import MarksToGrades from "./components/MarksToGrades";
import MaxOfThreeNumbers from "./components/MaxOfThreeNumbers";
import MultipleOf7 from "./components/MultipleOf7";

function App() {
  return (
    <>
      <MaxOfThreeNumbers num1={4} num2={7} num3={2} />
      <MultipleOf7 num1={23} />
      <MarksToGrades marks={90} />
    </>
  );
}

export default App;
