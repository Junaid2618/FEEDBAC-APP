let form = document.querySelector("form")
let btn = document.querySelector(".formbtn")
let textarea = document.querySelector("textarea")
let select = document.querySelector("select")
let ul = document.querySelector (".list-group")
let aa = document.querySelector(".deltebtn")
let removebtn = document.querySelector(".removebtn")

const buton = (e) => {
    e.preventDefault()

if (textarea.value.trim() === "") {
    alert("Please enter a task before submitting");
    return;
}


let li = document.createElement("li")
let h1 = document.createElement("h1")
let p  = document.createElement("p")
let pp = document.createElement ("button")
pp.className = "deltebtn"
h1.innerText =   "Rating : " + select.value
p.innerText =    "Review : " +  textarea.value
pp.innerText =  "Delete"
li.className = "list-item"

li.appendChild(h1)
li.appendChild(p)
li.appendChild(pp)

ul.appendChild(li)
form.reset()


}


form.addEventListener("submit" , buton)


const removeFeedback = (e) => {
    if (e.target.className === "deltebtn"){
        ul.removeChild(e.target.parentElement)
    }
}


ul.addEventListener("click" , removeFeedback )


const removeall = () => {
   
    ul.innerHTML = " ";
}

removebtn.addEventListener("click", removeall)


