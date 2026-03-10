let countVar = 0;

function updateCounter(){
    document.getElementById("count").innerHTML = countVar;
}

function increaseCount(){
    countVar++;
    updateCounter();

}

function decreaseCount(){
    countVar--;
    updateCounter();
    
}

function resetCount(){
    countVar = 0;
    updateCounter();
    
}
function saveCount(){
    localStorage.setItem("count",countVar);
}