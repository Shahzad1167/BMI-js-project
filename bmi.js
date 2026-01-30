const form = document.querySelector('#bmiForm');
form.addEventListener('submit', function (e)
{
   e.preventDefault();
   const weight=Number(document.querySelector('#weight').value);
   const height=Number(document.querySelector('#height').value);
   const result=document.querySelector('#result');
   if(isNaN(weight) || weight <0)
   {
     result.innerHTML = 'please enter a valid weight in kg';
   }
   if(isNaN(height) || height <0)
   {
     result.innerHTML = 'please enter a valid height in cm';
   }
    const bmi= (weight/((height*height)/10000)).toFixed(2);
   result.innerHTML = `BMI-Vlaue : ${bmi}` ;

});
