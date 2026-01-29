// let form = document.querySelector("form");
// form.addEventListener("submit",(e)=>{
//       e.preventDefault()
      
// })

// let input = document.getElementById("userInput");
// let btn = document.getElementById("submitBtn");
// let output = document.getElementById("output");

// btn.addEventListener("click", (e) => {
//     let value = input.value;

//     if (value !== "") {
//         let p = document.createElement("p");
//         p.innerText = value;

//         output.appendChild(p);
//         input.value = ""; // input clear
//     }
//     e.target.reset()
// });


let input = document.getElementById("taskinput");
let button = document.getElementById("addbtn")
let list = document.getAnimations("textlist");

button.addEventListener("click",(e) =>{
    let task = input.value
    if(task===""){
        alert("please enter a task"); 
    }
    
})



