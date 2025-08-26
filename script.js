let btn = document.querySelector("#btn");
  let count=0;
btn.addEventListener('click',()=>{
    if(count===0){
        btn.innerHTML="Remove Friend";
        count++;
    }
    else
    {
        btn.innerHTML = "Ad Friend";
        count --;
    }
})