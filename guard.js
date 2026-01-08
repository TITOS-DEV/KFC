mySession = sessionStorage.getItem('session')

if(mySession != 'yes'){
    window.location = "./index.html"
}

const logout = document.getElementById("logout");

logout.addEventListener("click",function(){
    sessionStorage.removeItem('session')
    window.location = "./index.html"
})