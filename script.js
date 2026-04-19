const display=document.getElementById("display");
let historyList = [];
function appendValue(value){
    if(value=="."){
        let parts=display.value.split(/[\+\-\*\/]/)
        let currentNumber=parts[parts.length-1];
        if(currentNumber.includes(".")){
            return;
        }
      if (display.value === "0" && value !== ".") {
    display.value = value;
    return;
}

    }
    
    const lastChar=display.value.slice(-1);
    const operators=["+","-","*","/"];
    if(display.value==""&&operators.includes(value)){
        return;
    }
    if(operators.includes(value)&&operators.includes(lastChar)){
        return;
    
    }
    display.value+=value;

}
function calculate(){
    try{
        let expression=display.value;
        let result=eval(display.value);
        if(result==Infinity||result==-Infinity||result==isNaN){
            display.value="error";
        }
        else{
            display.value=result;
            const history=document.getElementById("history");
            history.innerHTML+=`<div>${expression}=${result}</div>`
        }

    }
    catch{
        display.value="error";
        }
}
function clearDisplay(){
    display.value="";
}
function backspace(){
    display.value=display.value.slice(0,-1);
}
document.addEventListener("keydown",function(event){
    const key=event.key;
    if("0123456789".includes(key)){
        event.preventDefault();
        appendValue(key);
    }
    else if(["+","-","*","/","."].includes(key)){
        event.preventDefault();
        appendValue(key);
    }
    else if(key==="Enter"){
        event.preventDefault();
        calculate();
    }
    else if(key==="Backspace"){
        event.preventDefault();
        backspace();
    }
    else if(key==="Escape"){
        event.preventDefault();
        clearDisplay();
    }
})
function toggleHistory(){
    const history = document.getElementById("history");

    if (history.style.display === "none") {
        history.style.display = "block";
    } else {
        history.style.display = "none";
    }
    historyList.push(`${expression} = ${result}`);

// keep only last 5
if (historyList.length > 5) {
    historyList.shift();
}
history.innerHTML = historyList.map(item => `<div onclick="useHistory('${item.split('=')[0].trim()}')">${item}</div>`).join("");
}
function clearHistory(){
    historyList = [];
    document.getElementById("history").innerHTML = "";
}