interface CheckNegativeProps {
  num: number;
}

const CheckNegative = ({ num }: CheckNegativeProps) => {
  function isNegative(a: number): string {
    if (a < 0) return "Negative Number";
    else return "Not a Negative Number";
  }

  return (
    <div>
      <h1 className="text-1xl font-bold">Solution 6</h1>
      Result : {isNegative(num)}
    </div>
  );
};

export default CheckNegative;
