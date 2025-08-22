'use strict';
const socre0=document.getElementById('score--0');
const socre1=document.getElementById('score--1');
const current0=document.getElementById('current--0');
const current1=document.getElementById('current--1');
const player0=document.querySelector('.player--0');
const player1=document.querySelector('.player--1');
const dice0=document.querySelector('.dice');
const btnNew=document.querySelector('.btn--new');
const btnRoll=document.querySelector('.btn--roll');
const btnHold=document.querySelector('.btn--hold');
let currentscore=0;
let activeplayer=0;
let scores=[0,0];

socre0.textContent=0;
socre1.textContent=0;
dice0.classList.add('hidden');
const f=function(){
    currentscore=0;
            document.getElementById(`current--${activeplayer}`).textContent=0;
            activeplayer=activeplayer===0?1:0;
            player0.classList.toggle('player--active');
            player1.classList.toggle('player--active');
}

btnRoll.addEventListener('click',function(){
    const dice=Math.trunc(Math.random()*6)+1;
    dice0.classList.remove('hidden');
    dice0.src=`dice-${dice}.png`;
    if(dice!==1){
        currentscore+=dice;
        document.getElementById(`current--${activeplayer}`).textContent=currentscore;
    }else{
        f();
    }
});
    btnHold.addEventListener('click',function(){
        scores[activeplayer]+=currentscore;
        document.getElementById(`score--${activeplayer}`).textContent=scores[activeplayer];
        if(scores[activeplayer]>=100){
            document.querySelector(`.player--${activeplayer}`).classList.add('player--winner');
            dice0.classList.add('hidden');
            btnRoll.disabled=true;
            btnHold.disabled=true;
        }else{
            f();
        }
});


btnNew.addEventListener('click',function(){
    currentscore=0;
    activeplayer=0;
    scores=[0,0];
    socre0.textContent=0;
    socre1.textContent=0;
    current0.textContent=0;
    current1.textContent=0;
    player0.classList.remove('player--winner');
    player1.classList.remove('player--winner');
    player0.classList.add('player--active');
    player1.classList.remove('player--active');
    dice0.classList.add('hidden');
    btnRoll.disabled=false;
    btnHold.disabled=false;
});






    