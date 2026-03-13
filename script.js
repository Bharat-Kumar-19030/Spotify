console.log(99)
let currentSong=new Audio();
let playing=false;
let currentvol=0.5;
// async function getsongs(){
    
// }
async function getsongs(){
    let songs=await fetch("http://127.0.0.1:5500/songs/")
    let response=await songs.text();
    // console.log(response)
    let div=document.createElement("div");
    div.innerHTML=response;
    let as=div.getElementsByTagName("a");
    console.log(as)
    let songslist=[]
    for(let a of as){
        if(a.href.endsWith(".mp3")){
            console.log(a);
            songslist.push(a.href.split("/songs/")[1].replaceAll("%20"," "));
        }
    }
    return songslist;

}
const playMusic=(e)=>{
    currentSong.src="/songs/"+e;
    currentSong.play();
    playing=true;
    currentSong.volume=currentvol;
    let playbtn=document.querySelector("#playbarbuts").children[2].children[0];
    console.log(playbtn)
    playbtn.src="assets/pause.svg"
}
async function main(){
    let songs=await getsongs();
    console.log(songs)
    let ul=document.querySelector(".libitems");
    let playitem=document.querySelector("#playbaritem").children[1];;
    let html="";
    for(let song of songs){
        html+=`<div class="item">
                    <img src="assets/demo.webp" alt="img">
                    <div>
                        <span class="mname">${song.split(".mp3")[0]}</span>
                        <span class="desc">Playlist • Bharat Kumar</span>
                    </div>
                </div>`
        
    }
    ul.innerHTML=html;
    let play=document.querySelectorAll(".item")
    for(let item of play){
        item.addEventListener("click",function(){
            // console.log(item.querySelector(".mname").innerHTML)
            playMusic(item.querySelector(".mname").innerHTML + ".mp3");
            playitem.innerHTML=item.querySelector(".mname").innerHTML;
        })
    }

    currentSong.addEventListener("timeupdate", () => {
        const progress = (currentSong.currentTime / currentSong.duration) * 100;
        const seekBar = document.querySelector("#playbartime div:nth-child(2)");
        const seekDot = seekBar.querySelector("div"); // Assuming the dot is the only div inside

        // Update the background gradient of the seek bar
        seekBar.style.background = `linear-gradient(to right, white ${progress}%, #aaa2a2 ${progress}%)`;
        document.querySelector("#playbartime").children[0].innerText=`${Math.floor(currentSong.currentTime/60)}:${String(Math.floor(currentSong.currentTime%60)).padStart(2,'0')}`
        document.querySelector("#playbartime").children[2].innerText=`${Math.floor(currentSong.duration/60)}:${String(Math.floor(currentSong.duration%60)).padStart(2,'0')}`
        // Update the position of the seek dot
        if (seekDot) {
            seekDot.style.left = `${progress}%`;
        }
    });

    const seekBar = document.querySelector("#playbartime div:nth-child(2)");
    seekBar.addEventListener("click", (e) => {
        // console.log("this is e"+e);
        const percent = (e.offsetX / seekBar.offsetWidth) * 100;
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    });
    let playbtn=document.querySelector("#playbarbuts").children[2];
    playbtn.addEventListener("click",function(){
        let playbtnimg=playbtn.children[0];
        if(playing){
            currentSong.pause();
            playing=false;
            playbtnimg.src="assets/play.svg"
        }
        else{
            currentSong.play();
            playing=true;
            playbtnimg.src="assets/pause.svg"
        }
    })
    const vol=currentvol*100;
    const voldot=document.querySelector("#voldot")
    const volbar=document.querySelector("#volbar")
    volbar.style.background = `linear-gradient(to right, white ${vol}%, #aaa2a2 ${vol}%)`;
    voldot.style.left=`${vol}%`
    volbar.addEventListener("click",(e)=>{
        const percentage=(e.offsetX/ volbar.offsetWidth)*100;
        // console.log(percentage);
        currentvol= percentage/100;
        currentSong.volume=currentvol;
        console.log(currentvol);
        volbar.style.background = `linear-gradient(to right, white ${percentage}%, #aaa2a2 ${percentage}%)`;
        voldot.style.left=`${percentage}%`
    })


}
main()