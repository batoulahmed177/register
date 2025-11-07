      function display(){
        var uname=JSON.parse(localStorage.getItem("userName",(information.userName)));
        

              var welcomepage=document.getElementById("welcomepage")
welcomepage.innerHTML=`welcome ${uname}`;
       }