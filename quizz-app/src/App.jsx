import react from "react";
import QuestionBox from "./Components/QuestionBox";
import "./style.css";
function App(){
    return(
        <div className="container">
            <h1>Quiz App</h1>
            <QuestionBox />
        </div>
    )
}
export default App;