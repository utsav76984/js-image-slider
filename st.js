
const images = [
    './img/img-1.jpg',
    './img/img-2.jpg',
    './img/img-3.jpg',
    './img/img-4.jpg',
    './img/img-5.jpg'

    
]

let index = 0;

let img = document.getElementById("slide");


img.src = images[index];

const prevClick = () => {
    index--;
   
    if(index < 0){
        index = images.length-1;
    }
   
    img.src = images[index];
}
setInterval(
    
    nextClick = () =>{
    index++;

    if(index >= images.length - 1){
        index = 0;
    }
    img.src = images[index];
},2000)