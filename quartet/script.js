// Automatic Slideshow - change image every 4 seconds
var myIndex = 0;
// carousel();

function carousel() {
    var i;
    var x = document.getElementsByClassName("mySlides");
    if(x.length > 1){
        for (i = 0; i < x.length; i++) {
            x[i].style.display = "none";  
        }
        myIndex++;
        if (myIndex > x.length) {
            myIndex = 1;
        }
            x[myIndex-1].style.display = "block";  
        setTimeout(carousel, 4000);
    } else {
        x[0].style.display = "block";
    }
}

// Used to toggle the menu on small screens when clicking on the menu button
function menuToggle() {
    var x = document.getElementById("navDemo");
    if (x.className.indexOf("w3-show") == -1) {
        x.className += " w3-show";
    } else { 
        x.className = x.className.replace(" w3-show", "");
    }
}


var d = new Date();
var yy = d.getFullYear();
var mm = d.getMonth() + 1;
var dd = d.getDate();
var yymmdd = "day-" + yy + (mm<10 ? "0": "") + mm + (dd<10 ? "0": "") + dd;
console.log(yymmdd);

document.getElementById('today').innerHTML = "Today: " + d.toDateString();

function bodyLoad(){
    document.getElementById('banner').style.opacity = '1';
    document.getElementById('banner').style.filter = 'blur(0px)';
    setTimeout(toggleVN2, 3500);
    setTimeout(toggleVC, 7000);
}

var _delay = 700;
var VN2_pic = 0;
function toggleVN2(){
    let x = document.getElementById("VN2");
    x.style.opacity = 0;
    setTimeout(function(){
        if(VN2_pic == 0){
            x.childNodes[1].src="../images/quartet/karen.png"
            x.childNodes[1].alt="Karen Coelho"
            x.childNodes[4].innerHTML="<b>Karen Coelho</b>"
            VN2_pic = 1;
        }else{
            x.childNodes[1].src="../images/quartet/yulah.png"
            x.childNodes[1].alt="Yulah Noronha"
            x.childNodes[4].innerHTML="<b>Yulah Noronha</b>"
            VN2_pic = 0;
        }
    }, 1050);
    setTimeout(function(){x.style.opacity = 1}, 1050);
    setTimeout(toggleVN2, 7000);
}
var VC_pic = 0;
function toggleVC(){
    let x = document.getElementById("VC");
    x.style.opacity = 0;
    setTimeout(function(){
        if(VC_pic == 0){
            x.childNodes[1].src="../images/quartet/alisha.png"
            x.childNodes[1].alt="Alisha Almeida"
            x.childNodes[4].innerHTML="<b>Alisha Almeida</b>"
            VC_pic = 1;
        }else{
            x.childNodes[1].src="../images/quartet/joann.png"
            x.childNodes[1].alt="Joann Fernandes"
            x.childNodes[4].innerHTML="<b>Joann Fernandes</b>"
            VC_pic = 0;
        }
    }, 1050);
    setTimeout(function(){x.style.opacity = 1}, 1050);
    setTimeout(toggleVC, 7000);
}

