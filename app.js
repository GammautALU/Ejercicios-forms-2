const form = document.querySelector("form")
const n1 = document.querySelector("#num1")
const n2 = document.querySelector("#num2")
const resultado = document.querySelector("#resultado")

form.addEventListener("submit", (e)=>{
    e.preventDefault()
    resultado.textContent = parseInt(n1.value) + parseInt(n2.value)
})


form.addEventListener("reset", (e)=>{
    e.preventDefault()
    n1.value = NaN
    n2.value = NaN
    resultado.textContent = ""
})
