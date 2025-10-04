interface CheckAlphabetProps{
    input:string;
}

const CheckAlphabet = ({input}:CheckAlphabetProps)=> {

    function isAlphabet(text:string):string{
        if(text.length === 1 && (text>='A'|| text<='Z' || text>='a'||text<='z')){
            return `${text} is An Alphabet`
        }
        else{
            return `${text} is not An Alphabet`
        }
    }
  return (
    <div>
        <h1 className="text-1xl font-bold">Solution 9</h1>
        Result: {isAlphabet(input)}
        </div>
  )
}



export default CheckAlphabet
