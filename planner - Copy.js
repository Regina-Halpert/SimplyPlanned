const planner = document.getElementById('planner');

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const meals = ['Breakfast', 'Lunch', 'Dinner'];

days.forEach(day => {
  const daySection = document.createElement('div');
  daySection.classList.add('day');

  const title = document.createElement('h2');
  title.textContent = day;
  daySection.appendChild(title);

  meals.forEach(meal => {
    const row = document.createElement('div');
    row.classList.add('meal-row');

    const label = document.createElement('label');
    label.textContent = meal + ':';

    const mealInput = document.createElement('input');
    mealInput.type = 'text';
    mealInput.placeholder = `${meal} meal`;

    const linkInput = document.createElement('input');
    linkInput.type = 'url';
    linkInput.placeholder = 'Optional recipe link';

    row.appendChild(label);
    row.appendChild(mealInput);
    row.appendChild(linkInput);

    daySection.appendChild(row);
  });

  planner.appendChild(daySection);
});

document.getElementById('save-btn').addEventListener('click', () => {
  const allDays = document.querySelectorAll('.day');
  const mealPlan = {};

  allDays.forEach(daySection => {
    const dayName = daySection.querySelector('h2').textContent;
    const rows = daySection.querySelectorAll('.meal-row');

    mealPlan[dayName] = {};

    rows.forEach(row => {
      const mealType = row.querySelector('label').textContent.replace(':', '');
      const mealName = row.querySelector('input[type="text"]').value.trim();
      const recipeLink = row.querySelector('input[type="url"]').value.trim();

      mealPlan[dayName][mealType] = {
        meal: mealName,
        link: recipeLink || null
      };
    });
  });

  console.log('Saved Meal Plan:', mealPlan);
  alert('Meal plan saved! (Check the console for details)');
});
