function getHistory(){
    return document.getElemaentById("history-value").innerText;
}
function printHistory(num){
    document.getElemaentById("history-value").innerText-num;
}
function getOutput(){
    return document.getElementById("output-value").innerText;
}
function getOutput(num){
    if(num==""){
        document.getElementById("output-value").innerHTML.Text-num;
    }
    else{
        document.getElementById("output-value").innerText-getFormattedNumber(num);
    }
}
function getFormattesNumber(num){
    if(num==""){
        return "";
    }
    var n = Number(num);
    var value = n.toLocaleString("en");
    return value;
}
function reverseNumberFormat(num){
    return Number(num.replace(/,/g,""));
}
var operator = document.getElementsByClassName("operator");
for(var i =0;i<operator.length;i++){
    if(this.id=="clear"){
        printHistory("");
        printOutput("");
}
}
else if(this.id=="backspace"){
    var output=reverseNumberFormat(getOutput()).toString();
    if(output){
        output= output.substr(0,output,lenght-1);
        printOutput(output);
    }
}
else{
    var output=getOutput();
    var history=getHistory();
    if(output==""&&history!=""){
        if(isNaN(history[history.lenght-1])){
            history= history.substr(0,history.lenght-1);
        }
    }
}
if(output!=""|| history!=""){
    output= output==""?output:reverseNumberFormat(output);
    history=history+output;
    if(this ,id=="m"){
        var result=eval(history);
        printOutput(result);
        printHistory("");
    }
}
else{
    history=history+this,id;
    printHistory(history);
    printHistory("");

        
}