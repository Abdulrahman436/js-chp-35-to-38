

// ans no 1

function currentDate(){
    console.log(new Date)
}

currentDate()


// ans no 2

function greetUser(FirstName,LastName){
    console.log("Hello " + FirstName + " " + LastName)
}

greetUser("Muzammil","mohsin")


// ans no 3

function number(a,b){
    return a + b
}
console.log(number(17,29))


// ans no 4

function calculator(a,b,op){
    if (op === "+") return a+b
    if (op === "-") return a-b
    if (op === "*") return a*b
    if (op === "/") return a/b

    return "operator"
}
console.log(calculator(30,3,"+"))


// ans no 5

function square(num){
    return num * num
}
console.log(square(9))


// ans no 6

function factorial(n){
    let result = 1

    for (let i = 1; i <= n; i++){
        result= result * i
    }
return result

}
console.log(factorial(6))


// ans no 7

function counting(a,z){
  for(let i = a; i <= z ; i++){
    console.log(i)
  }
}
counting(1,10)



// ans no 9

console.log("Argument as values")

function area(width,height){
    return width * height
}
console.log(area(4,20))


console.log("Argument as variable")

let wid = 8
let hig = 3

function areaRec(width,height){
    return width * height
}
console.log(areaRec(wid,hig))
