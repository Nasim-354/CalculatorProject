let result = document.getElementById('result');
function myButton(num){
  result.value += num;
  
}
function clearFunction(){
  result.value = " ";
}

function answer(){
  let a = result.value;
  let b = eval(a);
  result.value = b;
}

function myDelete(){
  result.value = result.value.toString().slice(0,-1);
}