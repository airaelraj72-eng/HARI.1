function register(){

var name=document.getElementById("name").value;
var email=document.getElementById("email").value;
var phone=document.getElementById("phone").value;
var event=document.getElementById("event").value;

var mode=document.querySelector('input[name="mode"]:checked');

if(mode==null){
alert("Please select mode");
return;
}

var table=document.getElementById("table");

var row=table.insertRow();

row.insertCell(0).innerHTML=name;
row.insertCell(1).innerHTML=email;
row.insertCell(2).innerHTML=phone;
row.insertCell(3).innerHTML=event;
row.insertCell(4).innerHTML=mode.value;

alert("Registration Successful");

}