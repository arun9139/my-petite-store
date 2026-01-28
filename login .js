function validation(){
    var email = document.getElementById("email").value;
    var password =document.getElementById("password").value;


    if(
        email == "arun" &&
        password == "1145"
    ){
        alert("login successfully")
    }else{
        alert("all fileds required")
    
    }
}