const form = document.querySelector('#bmiForm');
form.addEventListener('submit', function (e)
{
   e.preventDefault();
   const weight=Number(document.querySelector('#weight').value);
   const height=Number(document.querySelector('#height').value);
   const result=document.querySelector('#result');
   const update=document.querySelector('#update');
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
   if(bmi<18.5)
   {
      update.innerHTML='Your BMI value is in Underweight category'
   }
   if(bmi>=18.5 && bmi <= 24.9)
   {
      update.innerHTML='Your BMI value is in Good category'
   }
   if(bmi>=24.9)
   {
      update.innerHTML='Your BMI value is in Overweight category'
   }

});
