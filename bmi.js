/*const form=document.querySelector('#bmiForm');
form.addEventListener('submit', function(e)
{
    e.preventDefault()
    const weight=parseInt(document.querySelector('#weight').value)
    const height=parseInt(document.querySelector('#height').value)
    const result=document.querySelector('#result')
    if(weight==='' || weight<0|| isNaN(weight))
    {
      result.innerHTML='Please give valid weight'
    }
     if(height==='' || height<0|| isNaN(height))
    {
      result.innerHTML='Please give valid weight'
    }
    else
    {
        result.innerHTML=(weight/((height*height)/10000)).toFixed(2);
    }

}); */

const form = document.querySelector('#bmiForm');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const weight = Number(document.querySelector('#weight').value);
    const height = Number(document.querySelector('#height').value);
    const result = document.querySelector('#result');

    if (isNaN(weight) || weight <= 0) {
        result.innerHTML = 'Please enter a valid weight';
        return;
    }

    if (isNaN(height) || height <= 0) {
        result.innerHTML = 'Please enter a valid height';
        return;
    }

    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    result.innerHTML = `Your BMI is ${bmi}`;
});
