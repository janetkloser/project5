// Recipe library - a collection of budget-friendly recipes for college students
const recipeLibrary = [
    {
        name: 'Scrambled Eggs & Toast',
        time: '10 minutes',
        ingredients: 'eggs, bread, butter, salt, pepper',
        instructions: '1. Crack eggs into a bowl and whisk. 2. Melt butter in a pan over medium heat. 3. Pour in eggs and stir slowly until cooked. 4. Toast bread and serve together.',
        keywords: ['eggs', 'bread', 'butter']
    },
    {
        name: 'Cheesy Quesadilla',
        time: '10 minutes',
        ingredients: 'tortilla, cheese, butter',
        instructions: '1. Heat a pan over medium heat. 2. Butter one side of the tortilla. 3. Add cheese to half the tortilla and fold. 4. Cook 2 minutes per side until golden and melty.',
        keywords: ['tortilla', 'cheese', 'butter']
    },
    {
        name: 'Pasta with Butter & Garlic',
        time: '20 minutes',
        ingredients: 'pasta, butter, garlic, salt, pepper',
        instructions: '1. Boil salted water and cook pasta. 2. Melt butter in a pan and saute garlic. 3. Drain pasta and toss with garlic butter. 4. Season with salt and pepper.',
        keywords: ['pasta', 'butter', 'garlic']
    },
    {
        name: 'Grilled Cheese Sandwich',
        time: '10 minutes',
        ingredients: 'bread, cheese, butter',
        instructions: '1. Butter the outside of both bread slices. 2. Place cheese between slices. 3. Cook in a pan over medium heat 3 minutes per side until golden brown.',
        keywords: ['bread', 'cheese', 'butter']
    },
    {
        name: 'Fried Rice',
        time: '15 minutes',
        ingredients: 'rice, eggs, soy sauce, oil, garlic',
        instructions: '1. Heat oil in a pan and saute garlic. 2. Add cooked rice and stir fry. 3. Push rice aside, scramble eggs in the pan. 4. Mix together and add soy sauce.',
        keywords: ['rice', 'eggs', 'soy sauce']
    },
    {
        name: 'Tomato Pasta',
        time: '20 minutes',
        ingredients: 'pasta, canned tomatoes, garlic, olive oil, salt',
        instructions: '1. Cook pasta in salted boiling water. 2. Saute garlic in olive oil. 3. Add canned tomatoes and simmer 10 minutes. 4. Toss with drained pasta.',
        keywords: ['pasta', 'tomato', 'garlic']
    },
    {
        name: 'Veggie Omelette',
        time: '15 minutes',
        ingredients: 'eggs, spinach, cheese, butter, salt, pepper',
        instructions: '1. Whisk eggs with salt and pepper. 2. Melt butter in a pan over medium heat. 3. Pour in eggs and let set slightly. 4. Add spinach and cheese, fold omelette in half.',
        keywords: ['eggs', 'spinach', 'cheese']
    },
    {
        name: 'Peanut Butter Banana Toast',
        time: '5 minutes',
        ingredients: 'bread, peanut butter, banana',
        instructions: '1. Toast bread to your liking. 2. Spread peanut butter generously. 3. Slice banana and layer on top. 4. Enjoy as a quick and filling snack or meal.',
        keywords: ['bread', 'peanut butter', 'banana']
    },
    {
        name: 'Chicken & Rice Bowl',
        time: '25 minutes',
        ingredients: 'chicken, rice, soy sauce, garlic, oil',
        instructions: '1. Cook rice according to package. 2. Season chicken with salt and pepper. 3. Cook chicken in oil until done, then slice. 4. Serve over rice with soy sauce and garlic.',
        keywords: ['chicken', 'rice', 'soy sauce']
    },
    {
        name: 'Tuna Melt',
        time: '15 minutes',
        ingredients: 'canned tuna, bread, cheese, mayonnaise',
        instructions: '1. Mix tuna with mayonnaise. 2. Spread onto bread slices. 3. Top with cheese. 4. Broil or toast in a pan until cheese is melted and bubbly.',
        keywords: ['tuna', 'bread', 'cheese']
    },
    {
        name: 'Mac and Cheese',
        time: '20 minutes',
        ingredients: 'pasta, cheese, butter, milk, salt',
        instructions: '1. Boil pasta in salted water and drain. 2. Melt butter in the pot. 3. Add milk and cheese and stir until melted. 4. Toss with pasta and serve hot.',
        keywords: ['pasta', 'cheese', 'milk', 'butter']
    },
    {
        name: 'Banana Oat Pancakes',
        time: '15 minutes',
        ingredients: 'banana, oats, eggs, butter',
        instructions: '1. Mash banana in a bowl. 2. Mix in oats and eggs until combined. 3. Cook small scoops in a buttered pan over medium heat. 4. Flip when edges look set, about 2 minutes per side.',
        keywords: ['banana', 'oats', 'eggs']
    },
    {
        name: 'Egg and Potato Hash',
        time: '20 minutes',
        ingredients: 'potato, eggs, onion, oil, salt, pepper',
        instructions: '1. Dice potato and cook in oil over medium heat until crispy. 2. Add diced onion and cook until soft. 3. Make wells and crack in eggs. 4. Cover and cook until eggs are set.',
        keywords: ['potato', 'eggs', 'onion']
    },
    {
        name: 'Sweet Potato and Black Bean Bowl',
        time: '30 minutes',
        ingredients: 'sweet potato, canned black beans, olive oil, salt, pepper',
        instructions: '1. Dice sweet potato and roast at 400F with olive oil for 25 minutes. 2. Heat black beans in a pot. 3. Combine in a bowl. 4. Season with salt and pepper and serve.',
        keywords: ['sweet potato', 'black beans', 'olive oil']
    },
    {
        name: 'Caprese Salad',
        time: '5 minutes',
        ingredients: 'tomato, mozzarella, basil, olive oil, salt, pepper',
        instructions: '1. Slice tomato and mozzarella. 2. Alternate slices on a plate. 3. Tuck basil leaves between slices. 4. Drizzle with olive oil and season with salt and pepper.',
        keywords: ['tomato', 'mozzarella', 'basil']
    },
    {
        name: 'Microwave Mug Omelette',
        time: '5 minutes',
        ingredients: 'eggs, cheese, milk, salt, pepper',
        instructions: '1. Crack eggs into a mug and add a splash of milk. 2. Whisk with a fork. 3. Microwave 1 minute, stir, microwave another 30 seconds. 4. Top with cheese and season with salt and pepper.',
        keywords: ['eggs', 'cheese', 'milk']
    },
    {
        name: 'Egg Drop Soup',
        time: '10 minutes',
        ingredients: 'eggs, chicken broth, soy sauce, garlic, green onion',
        instructions: '1. Bring chicken broth to a boil with garlic and soy sauce. 2. Whisk eggs in a bowl. 3. Slowly drizzle eggs into the boiling broth while stirring. 4. Top with green onion and serve hot.',
        keywords: ['eggs', 'chicken broth', 'soy sauce']
    },
    {
        name: 'Microwave Baked Potato',
        time: '10 minutes',
        ingredients: 'potato, butter, cheese, salt',
        instructions: '1. Pierce potato all over with a fork. 2. Microwave on high 5 minutes, flip, microwave 3 more minutes. 3. Slice open and add butter and cheese. 4. Season with salt and serve.',
        keywords: ['potato', 'butter', 'cheese']
    }
    
];

// Get references to HTML elements
const ingredientInput = document.getElementById('ingredientInput');
const findRecipesBtn = document.getElementById('findRecipesBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const recipeResults = document.getElementById('recipeResults');

// Listen for button click
findRecipesBtn.addEventListener('click', function() {
    const input = ingredientInput.value.trim().toLowerCase();

    // If input is empty show error and stop
    if (input === '') {
        errorMessage.textContent = 'Please enter at least one ingredient!';
        errorMessage.classList.remove('d-none');
        return;
    }

    // Hide previous errors and results, show spinner
    errorMessage.classList.add('d-none');
    recipeResults.innerHTML = '';
    loadingSpinner.classList.remove('d-none');

    // Split input into individual ingredients
    const userIngredients = input.split(',').map(i => i.trim());

    // Find matching recipes
    const matches = findMatchingRecipes(userIngredients);

    // Simulate a short delay so the spinner is visible
    setTimeout(function() {
        loadingSpinner.classList.add('d-none');

        if (matches.length === 0) {
            errorMessage.textContent = 'No recipes found with those ingredients. Try adding more!';
            errorMessage.classList.remove('d-none');
        } else {
            displayRecipes(matches);
        }
    }, 800);
});

// Function that finds recipes matching the user's ingredients
function findMatchingRecipes(userIngredients) {
    const scored = recipeLibrary.map(function(recipe) {
        let matchCount = 0;
        recipe.keywords.forEach(function(keyword) {
            userIngredients.forEach(function(ingredient) {
                if (ingredient.includes(keyword) || keyword.includes(ingredient)) {
                    matchCount++;
                }
            });
        });
        return { recipe: recipe, score: matchCount };
    });

    // Sort by most matches and return top 3 that have at least 1 match
    return scored
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(item => item.recipe);
}

// Function that builds and displays recipe cards
function displayRecipes(recipes) {
    recipes.forEach(function(recipe) {
        const card = document.createElement('div');
        card.className = 'col-12 col-md-4';
        card.innerHTML = `
            <div class="card h-100 p-3">
                <div class="card-body">
                    <h5 class="card-title">${recipe.name}</h5>
                    <p class="text-muted mb-2">⏱ ${recipe.time}</p>
                    <h6>Ingredients</h6>
                    <p>${recipe.ingredients}</p>
                    <h6>Instructions</h6>
                    <p>${recipe.instructions}</p>
                </div>
            </div>
        `;
        recipeResults.appendChild(card);
    });
}

/*
AI DISCLOSURE: Claude honestly helped me out with this whole section.
It helped me plan and build my entire javascript section by section.
I had Claude explain each piece of code before typing it myself so I could understand it.
I dont think I would be able to fully do this on my own, however I defenitly understand it a lot better now
Originally planned to use the Anthropic API directly but switched to a local recipe library
due to browser security limitations (CORS). Claude suggested this approach as a reliable alternative.
*/







