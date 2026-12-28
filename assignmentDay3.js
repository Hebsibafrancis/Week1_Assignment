/* function isOddOrEven(num){
    if (num%2==0){
        console.log("The number is even" ,num )
    }
    else{
        console.log("The number is odd" ,num)
    }
}
isOddOrEven(5)
isOddOrEven(10)
isOddOrEven(15)
isOddOrEven(20) */

/* function defineNumber(num){
    if (num>0){
        console.log("The number is positive", num)
    }
    else if(num<0){
        console.log("The number is negative", num)
    }
    else{
        console.log("The number is neutral", num)
    }  

}

defineNumber(5)
defineNumber(-100)
defineNumber(0) */

function browserName(browser){
    if (browser==="Chrome"){
        console.log("The browser is Chrome")
    }
    else if(browser==="Firefox"){
        console.log("The browser is Firefox")
    }
    else{
        console.log("The browser is not recognized")
    }
}
browserName("Chrome")
browserName("Firefox")
browserName("Safari")

let testType = "Functional"
switch(testType){
    case "Smoke":
        console.log("Running Smoke Test")
        break
    case "Sanity":
        console.log("Running Sanity Test")
        break
    case "Regression":
        console.log("Running Regression Test")
        break
    default:
        console.log("Test type is default(Smoke)")

}