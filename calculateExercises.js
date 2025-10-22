function calculateExercises(dailyHours, target) {

  const periodLength = dailyHours.length;

 
  const trainingDays = dailyHours.filter(h => h > 0).length;


  const totalHours = dailyHours.reduce((sum, h) => sum + h, 0);
  const average = totalHours / periodLength;


  const success = average >= target;

  
  let rating;
  let ratingDescription;

  if (average >= target) {
    rating = 3;
    ratingDescription = 'Excelente, ¡lograste tu objetivo!';
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = 'No está tan mal, pero podría ser mejor';
  } else {
    rating = 1;
    ratingDescription = 'Necesitas mejorar tu constancia';
  }


  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average
  };
}

const resultado = calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2);
console.log(resultado);
