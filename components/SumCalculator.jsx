import { useState } from "react";
import ErrorPopup from "./ErrorPopup";

function SumCalculator() {
    const [firstNum, setFirstNum] = useState("");
    const [secondNum, setSecondNum] = useState("");
    const [result, setResult] = useState(null);
    const [isError, setIsError] = useState(false);

    // handle when btutton 'calculate sum' is clicked
    function handleClick(e) {
        e.preventDefault();

        // check if field is empty
        if (!firstNum || !secondNum) {
            setIsError(true);
            return;
        }

        // check if number is not a number.
        if (isNaN(firstNum) || isNaN(secondNum)) {
            setIsError(true);
            return;
        }

        setIsError(false);
        setResult(Number(firstNum) + Number(secondNum));
    }

    // handle button clear
    function handleClear(e) {
        e.preventDefault();

        setFirstNum("");
        setSecondNum("");
        setResult("");
        setIsError(false);
    }

    return (
        <div className="calculator-container">
            <button onClick={handleClear} className="clear-btn">
                🔄️
            </button>
            <form action="submit" className="form">
                <label htmlFor="num-01">Number 1</label>
                <input
                    value={firstNum}
                    type="text"
                    id="num-01"
                    name="num-01"
                    onChange={(e) => setFirstNum(e.target.value)}
                />
                <label htmlFor="num-02">Number 2</label>
                <input
                    value={secondNum}
                    type="text"
                    id="num-02"
                    name="num-02"
                    onChange={(e) => setSecondNum(e.target.value)}
                />

                <button className="btn" onClick={handleClick}>
                    Calculate Sum
                </button>
                <p className="result">
                    {result !== null && ` Result: ${Number(result).toFixed(3)}`}
                </p>
            </form>

            {isError && (
                <ErrorPopup message="Please enter valid numbers in both fields" />
            )}
        </div>
    );
}

export default SumCalculator;
