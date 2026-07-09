# Workout Meal Recommender

A small static web app that recommends meals from workout and diet parameters.

## Location

Stored at:

```text
/home/jhowden0101/workout-meal-recommender
```

## Run

Open this file in a browser:

```text
/home/jhowden0101/workout-meal-recommender/index.html
```

No install step is required.

## Current Parameters

- Workout type
- Duration
- Intensity
- Meal timing
- Time window
- Meal size
- Fitness goal
- Diet type
- Prep time
- Dairy, gluten, nut, and egg restrictions
- Optional `.txt` or `.csv` shopping list upload
- Customisation dropdown with light or dark mode
- Short cooking instructions for each recommended meal
- Dark manga-panel background and jagged caption-style visual treatment
- Two-window flow: input first, then a separate results view
- Workout summary on the results view
- Ingredient availability labels for uploaded shopping lists
- Copyable missing-items shopping list
- Serving size controls with adjusted macro estimates
- Locally saved meal preference defaults
- Nutrition estimate disclaimer

## Assets

- `assets/dark-manga-panel-background.png` is the generated dark manga-panel background image used by the app.
- `assets/dark-anime-industrial-kitchen.png` is the previous generated anime-inspired background image kept in the project.
- `assets/industrial-kitchen-workshop.png` is the previous generated industrial background image kept in the project.

When a shopping list is uploaded, recommendations only show meals with at least half of their ingredients available. The list is read locally in the browser and is not sent anywhere.

## Notes

This is fitness-support meal guidance, not medical nutrition advice.
