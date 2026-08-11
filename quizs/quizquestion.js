const quizData=[{
    question:"which language run in web brouser?",
    a:"java",
    b:"C++",
    c:"python",
    d:"javascript",
    correct:"d",
},
{
    question:"what CSS stands for?",
    a:"computer style sheet ",
    b:"creative style system",
    c:"cascading style sheet",
    d:"colorful style sheet",
    correct:"c",
},
{
    question:"what HTML stands for?",
    a:"hypertext markup language ",
    b:"high text machine language",
    c:"hyperlink text management language",
    d:" home tool markup language",
    correct:"a",
},
{
    question:"which year javascript launched?",
    a:"1965 ",
    b:"1950",
    c:"1987",
    d:"1990",
    correct:"b",
},
];
const quiz=document.getElementById("quiz");
const answerElements=document.querySelectorAll(".answer");
const questionElement=document.getElementById("question");
const a_text=document.getElementById("a_text");
const b_text=document.getElementById("b_text");
const c_text=document.getElementById("c_text");
const d_text=document.getElementById("d_text");
const submitButton=document.getElementById("submit");
const scoreButton=document.getElementById("score");
let currentQuiz=0;
let score=0;
const deselectAnswers=()=>{
    answerElements.forEach((answer)=>(answer.checked=false));
};
const getSelected=()=>{
    let answer;
    answerElements.forEach((answerElement)=>{
        if(answerElement.checked)answer=answerElement.id;
});
    return answer;
};
const loadQuiz=()=>{
    deselectAnswers();
    if(currentQuiz<quizData.length){
        const currentQuizData=quizData[currentQuiz];
        questionElement.innerText=currentQuizData.question;
        a_text.innerText=currentQuizData.a;
        b_text.innerText=currentQuizData.b;
        c_text.innerText=currentQuizData.c;
        d_text.innerText=currentQuizData.d;
        
    }
    else{
        alert(`last question`);
    }
};
loadQuiz();
submitButton.addEventListener("click",()=>{
    const answer=getSelected();
    if(answer){
        if(answer===quizData[currentQuiz].correct)score++;
        currentQuiz++;
        loadQuiz();
    }
});
scoreButton.addEventListener("click",()=>{
    alert(`alert..!! your score is:${score}/${quizData.length}`);
});
