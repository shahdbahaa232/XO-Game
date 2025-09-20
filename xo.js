let turn ='X';
let title=document.querySelector('.title')
let sq=[]
function game(id){
    let ele=document.getElementById(id);
    if(turn==='X'&& ele.innerHTML=='' ){
        ele.innerHTML='X'
        turn='O';
        title.innerHTML='O';
    }
    else if(turn==='O'&& ele.innerHTML==''){
         ele.innerHTML='O'
        turn='X';
        title.innerHTML='X';

    }
    iswin()
}

function iswin(){
    for(let i=1;i<10;i++){
      sq[i] = document.getElementById('item'+i).innerHTML;
    }
    if(sq[1]===sq[2]&& sq[2]==sq[3]&& sq[1] !=''){
    end(1,2,3)
    }
   else if(sq[4]===sq[5]&& sq[5]==sq[6]&& sq[5] !=''){
     end(4,5,6)
    }
 else if(sq[7]===sq[8]&& sq[8]==sq[9]&& sq[8] !=''){
end(7,8,9)
    }
   else if(sq[1]===sq[4]&& sq[4]==sq[7]&& sq[1] !=''){
end(1,4,7)
    }
   else if(sq[2]===sq[5]&& sq[5]==sq[8]&& sq[5] !=''){
end(2,5,8)
    }
    else if(sq[3]===sq[6]&& sq[6]==sq[9]&& sq[6] !=''){
end(3,6,9)
    }
    else if(sq[1]===sq[5]&& sq[5]==sq[9]&& sq[5] !=''){
end(1,5,9)
    }
   else if(sq[3]===sq[5]&& sq[5]==sq[7]&& sq[5] !=''){
end(3,5,7)
    }
    else{
        checkDraw();

    }
}
function end(n1,n2,n3){
     title.innerHTML=`${sq[n1]} is win`;
     document.getElementById('item'+n1).style.background='black';
     document.getElementById('item'+n2).style.background='black';
     document.getElementById('item'+n3).style.background='black';
     setInterval(function(){ title.innerHTML+='.'},1000)
     setTimeout(function(){location.reload()},4000)
}
function checkDraw(){
    let full = true;
    for(let i=1; i<10; i++){
        if(document.getElementById('item'+i).innerHTML === ''){
            full = false;
            break;
        }
    }
    if(full){
        title.innerHTML = 'The two teams are equal';
         setInterval(function(){ title.innerHTML+='.'},1000)
        setTimeout(function(){ location.reload(); }, 4000);
    }
}
