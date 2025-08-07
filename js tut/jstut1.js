let username;


document.getElementById("submit").onclick= function(){
    username = document.getElementById("username").value;
    document.getElementById("prompt").textContent = `Your username will be displayed here: ${username}`;

}

