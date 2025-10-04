interface MaxOfThreeNumbersProps {
  num1: number;
  num2: number;
  num3: number;
}

const MaxOfThreeNumbers = ({ num1, num2, num3 }: MaxOfThreeNumbersProps) => {
  function heighestNumber(a: number, b: number, c: number): string {
    if (a > b && a > c) {
      return `${a} is the Greatest Number`;
    } else if (b > a && b > c) {
      return `${b} is the Greatest Number`;
    } else {
      return `${c} is the Greatest Number`;
    }
  }

  return (
    <div>
      <h1 className="font-bold text-1xl">Solution 1</h1>
      Result : {heighestNumber(num1, num2, num3)}
    </div>
  );
};

export default MaxOfThreeNumbers;
