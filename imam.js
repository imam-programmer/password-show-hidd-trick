let secret=document.querySelector('#secret');
let check=document.querySelector('#check')
let label=document.querySelector('label');
check.addEventListener('click',()=>{
let pas=secret.getAttribute('type')
if(pas=='password'){
    secret.setAttribute('type','text')
   label.innerHTML='<i class="fa-regular fa-eye"></i>'
}else{
    secret.setAttribute('type','password')
    label.innerHTML='<i class="fa-regular fa-eye-slash"></i>'
}
})