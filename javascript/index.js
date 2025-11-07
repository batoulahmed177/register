var userEmail=document.getElementById("userEmail");
var userPassword=document.getElementById("userPassword");
var userName=document.getElementById("userName");
var UEmail=document.getElementById("UEmail");
var UPassword=document.getElementById("UPassword");
information=[];
if(localStorage.getItem("perinfo")){
information=JSON.parse(localStorage.getItem("perinfo"))
}
function login(){
    info={
        UEmail:userEmail.value,
        UPassword: userPassword.value
    }
    if(info.UPassword && info.UEmail){
    detectemail(info.UEmail )
    }
    else{
                  userPassword.nextElementSibling.classList.remove("d-none") 

    }
}
function signup(){
    if(checkinputs(userName) && checkinputs(userEmail) && checkinputs(userPassword)) {
        info={
        Uname: userName.value,
        Uemail: userEmail.value,
        Upassword: userPassword.value
    }
  
    information.push(info)
    console.log(information);
    
    localStorage.setItem("perinfo",JSON.stringify(information))
    window.location.href= "./index.html"
    }
    }


function detectemail(input1 , input2){
    for(var i=0; i<information.length;i++){
    if(information[i].Uemail === input1.value && information[i].UPassword === input2.value  ){
        localStorage.setItem('userName' , information[i].userName)
        window.location.href="../welcome.html";
return;
    }
          userPassword.nextElementSibling.classList.remove("d-none") 
}
}
function checkinputs(input){
    var regex={
userName:/^[a-zA-z]{5,15}$/,
userEmail:/^.{2,15}@(gmail|yahoo|hotline)(.com)$/,
userPassword:/^.{5,10}$/

    }
if(regex[input.id].test(input.value)){
    input.classList.add("is-valid")
input.classList.remove("is-invalid")
input.nextElementSibling.classList.add("d-none")
return true

    }else{
        input.classList.remove("is-valid")
input.classList.add("is-invalid")
input.nextElementSibling.classList.remove("d-none")
return false
    }


}
