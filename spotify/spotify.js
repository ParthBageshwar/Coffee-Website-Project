console.log("welcome to spotify");

//initalize the variables
let songIndex = 0;
let audioElement = new Audio('/assets/song.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
// let songItems = Array.from(document.getElementsByClassName('songItem'));


let songs =[
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""},
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""},
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""},
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""},
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""},
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""},
    {songName:"anything", filePath:"/assets/song.mp3", coverPath:""}
]

// songItems.forEach((element,i)=>{
//     console.log(element, i);
//     element.getElementsbyTagName("img")[0].src = songs[i].coverPath;
// });


// audioElement.play();

//handle play/pause click

masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
       audioElement.play();
       gif.style.opacity = 1;
    }
    else{
       audioElement.pause();
       gif.style.opacity = 0;
    }
})

audioElement.addEventListener('timeupdate', ()=>{
 

       let progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
      myProgressBar.value = progress;
})
myProgressBar,addEventListener('change', ()=>{
    audioElement.currentTime= myProgressBar.value *audioElement.duration/100;
})