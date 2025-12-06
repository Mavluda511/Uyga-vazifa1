var login = prompt("Login yoz")

if(login==="admin"){
var login = +prompt("Login yoz")
if(login === 12345){
    alert("Xush kelibsiz")
}
else if(isNaN(login)){
    alert("Iltimos raqam kiriting")
}
    else if(login<12345){
        alert("Xato")
    }
}


