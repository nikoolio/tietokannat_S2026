console.log("Laitetaan ensimmäinen callback käyntiin.");
setTimeout(doSomething,2000);

function doSomething(){
    console.log("Demonstrating the callbacks");
}

console.log("Laitetaan toinen callback käyntiin.");
setTimeout(function (){console.log("Callback2 valmis.")}, 3000);

console.log("Laitetaan kolmas callback käyntiin.");
setTimeout(()=>{console.log("Callback3 on valmis.")}, 4000);

console.log("Odotetaan callbackien pääsy maaliin.");
