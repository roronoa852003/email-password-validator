let email = document.querySelector('#email');
let password = document.querySelector('#password');
let btn = document.querySelector('.primary-btn');
let errormsg=document.querySelector('.emailerror');
let passworderrormsg=document.querySelector('.passworderror');
let isValid=true;

btn.addEventListener('click', function (event) {
    event.preventDefault();

    errormsg.style.display='none';
    passworderrormsg.style.display='none';

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
    if(!emailRegex.test(email.value)){
        errormsg.style.display='block';
        if(email.value===''){
            
            errormsg.textContent='email.field cannot be empty';
        }else{
            errormsg.textContent='please enter a valid email address';
        }

        isValid=false;

    }
    if(!passwordRegex.test(password.value)){
        passworderrormsg.style.display='block';
        if(password.value===''){
            passworderrormsg.textContent='password field cannot be empty';
        }else{
            passworderrormsg.textContent='please enter a valid passord';
        }
        isValid=false;

    }

    if(isValid){
        alert('Form submitted successfully!');
        email.value='';
        password.value='';
        
    }

});