// calculator Functions

let result = document.querySelector('#result')

// Function to type and hold input values
const appendToResult =(value) =>result.value += value

// Function to reset input
const resetREsult =()=> result.value='';

const deleteResult =()=> result.value = result.value.slice(0, -1)
const calculate =() => {
    try {
        result.value=eval(result.value)
    } catch (error) {
        result.value = "Error", Error
    }
}
 // Toggle Functions

 let lightView = document.querySelector('#light-view');
 let darkView= document.querySelector('#dark-view');
 let circle= document.querySelector('.circle');
 let colorView = document.querySelector('#color-view');
 let body= document.body;

 const defaultView =(view) => body.className =view;
 darkView.addEventListener('click',() =>{
    defaultView()
    circle.style.left ='0';
 })

 const setView =(view) => body.className =view;
 lightView.addEventListener('click',()=>{
    setView('light-view')
    circle.style.left='50%'
 })
  
  colorView.addEventListener('click',() =>{
    setView ('color-view')
    circle.style.left ='50%'
  })
