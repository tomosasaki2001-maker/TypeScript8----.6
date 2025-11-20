import { useEffect } from "react";
import { useLocation } from "react-router-dom"



interface Quiz {
  question:string,
  select:string[],
  answer:string,
}


export default function Quiz() {

    const location = useLocation();
    const {genre} = location.state || {genre:"onePiec"};
    const {difficulty} = location.state || {difficulty:"easy"};

    useEffect(()=>{
      const fetchQuiz = async()=>{
        

      }

    },[genre,difficulty]);
    console.log(difficulty);
    console.log(genre);
  return (
    <div className="quiz">
        <h2 className="title">Quiz</h2>

    </div>
  )
}
