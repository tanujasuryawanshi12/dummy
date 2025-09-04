let userValEl = document.getElementById("userVal");
let myImgEl = document.getElementById("myImg");
let timmerEl = document.getElementById("timmer");
let counter =10;

let intervalId = setInterval(()=>{

    counter = counter -1;
    timmerEl.textContent=counter;

    if(counter===0){
        clearInterval(intervalId);
         myImgEl.src="https://ugc.futurelearn.com/uploads/images/30/a4/30a43d5a-b1f3-455f-b815-b67acd7512a3.jpg" ;
    userValEl.style.display="none";



    }

},1000)

function onDefuseBomb(){
    let userValue = userValEl.value;
   if(userValue === "defuse" && counter>0){
    clearInterval(intervalId);
    myImgEl.src="https://img.freepik.com/free-photo/world-smile-day-emojis_23-2149024487.jpg?semt=ais_hybrid&w=740";
    userValEl.style.display="none";

   }
   else{

       clearInterval(intervalId);
       myImgEl.src="https://ugc.futurelearn.com/uploads/images/30/a4/30a43d5a-b1f3-455f-b815-b67acd7512a3.jpg" ;
    userValEl.style.display="none";



   }
}