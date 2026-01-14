const result = document.querySelector('#result');
const imageborder = document.querySelector('#imageborder');
const weather = document.getElementById("weather");



const fetchPromise = () => {
   result.innerHTML = 'loading...';
 imageborder.innerHTML ='';
   fetch ('https://api.openweathermap.org/data/2.5/weather?q=Lagos&appid=285d4ef9d1720031338cb98fd901bd19')
   .then (response => response.json())
   .then (data => {
    console.log(data)
      result.innerHTML =`Status: ${data.weather[0].main}`;
      weather.innerText = data.weather[0].description;
    

   })
   .catch(error => {
      result.innerHTML = `Error Message: ${error.message}`


   });
   
};