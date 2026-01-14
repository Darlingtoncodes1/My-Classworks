let passwowd =prompt('please enter your password')
const passwordvalidator =(password)=> {
    let hasupper = false;
    let haslower=false;
    let hasnumber= false;
    let hasspecial=false;

    let specialchar=",.!@#$%^&*()_+<script>"
    
    for(let i=0; i < password.length; i++) {
        const char=password[i];
        if(char >= "A"&& char <="Z"){
            hasupper= true;
         } else if (char >="a"&& char <="z"){
            haslower=true;
         }else if (char >= '0'&& char<="9"){
            hasnumber= true;
         }else if (specialchar.includes(char)){
            hasspecial = true
         }
    }
    let passwordisok=password.length>=8;
    let isvalid=hasupper&&haslower&&hasspecial&&hasnumber&&passwordisok;
    return isvalid
}
let isok =passwordvalidator(passwowd);
alert(isok ? "password is valid":"password is not valid")





const result = document.querySelector('#result');
const imagecontainer = document.querySelector('#imagecontainer');

const fetchPromise = () => {
   result.innerHTML = 'loading...';
   imagecontainer.innerHTML ='';

   fetch ('https://dog.ceo/api/breeds/image/random')
   .then (response => response.json())
   .then (data => {
      result.innerHTML =`status: ${data.status}`;
      imagecontainer.innerHTML = `<img src ="${data.message}" alt ="Random Dog" height = "200" />`
   })
   .catch(error => {
      result.innerHTML = `Error message: ${error.message}`
   });
};




   
   
