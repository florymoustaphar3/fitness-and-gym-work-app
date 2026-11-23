import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type MacroTone = 'calories' | 'protein' | 'carbs' | 'fats';

interface MacroCard {
  label: string;
  eaten: number;
  target: number;
  unit: string;
  tone: MacroTone;
}

interface Ingredient {
  name: string;
  grams: number;
}

interface MealCard {
  id: string;
  slot: string;
  time: string;
  title: string;
  description: string;
  image: string;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: Ingredient[];
  featured?: boolean;
}

interface DayMenu {
  id: string;
  label: string;
  dateLabel: string;
  water: number;
  macros: MacroCard[];
  meals: MealCard[];
}

const WATER_GOAL = 2.5;
const WATER_STEP = 0.25;
const GLASS_ML = 250;
const GLASS_COUNT = 10;

const DAYS: DayMenu[] = [
  {
    id: 'fri',
    label: 'Friday',
    dateLabel: 'November 20',
    water: 1.25,
    macros: [
      { label: 'Calories', eaten: 1480, target: 2200, unit: 'Kcal', tone: 'calories' },
      { label: 'Protein', eaten: 98, target: 150, unit: 'G', tone: 'protein' },
      { label: 'Carbs', eaten: 170, target: 250, unit: 'G', tone: 'carbs' },
      { label: 'Fats', eaten: 46, target: 65, unit: 'G', tone: 'fats' },
    ],
    meals: [
      {
        id: 'fri-lunch',
        slot: 'Lunch',
        time: '12:40 PM',
        title: 'Tomato Soup Bowl',
        description: 'Warm tomato soup with toasted bread and a drizzle of olive oil.',
        image: '/images/meal-soup.jpg',
        kcal: 360,
        protein: 14,
        carbs: 48,
        fats: 12,
        ingredients: [
          { name: 'Tomato Soup', grams: 300 },
          { name: 'Toasted Bread', grams: 60 },
          { name: 'Olive Oil', grams: 5 },
        ],
        featured: true,
      },
      {
        id: 'fri-breakfast',
        slot: 'Breakfast',
        time: '08:10 AM',
        title: 'Berry Smoothie',
        description: 'Blended berries with yogurt.',
        image: '/images/meal-snack.jpg',
        kcal: 300,
        protein: 18,
        carbs: 36,
        fats: 8,
        ingredients: [],
      },
      {
        id: 'fri-dinner',
        slot: 'Dinner',
        time: '07:30 PM',
        title: 'Cheeseburger Night',
        description: 'Classic cheeseburger with a side salad.',
        image: '/images/meal-burger.jpg',
        kcal: 690,
        protein: 36,
        carbs: 48,
        fats: 34,
        ingredients: [],
      },
      {
        id: 'fri-snack',
        slot: 'Snack',
        time: '04:20 PM',
        title: 'Fruit Plate',
        description: 'Seasonal fruit mix.',
        image: '/images/meal-fruit.jpg',
        kcal: 150,
        protein: 2,
        carbs: 34,
        fats: 1,
        ingredients: [],
      },
    ],
  },
  {
    id: 'sat',
    label: 'Saturday',
    dateLabel: 'November 21',
    water: 1.5,
    macros: [
      { label: 'Calories', eaten: 1650, target: 2200, unit: 'Kcal', tone: 'calories' },
      { label: 'Protein', eaten: 112, target: 150, unit: 'G', tone: 'protein' },
      { label: 'Carbs', eaten: 185, target: 250, unit: 'G', tone: 'carbs' },
      { label: 'Fats', eaten: 51, target: 65, unit: 'G', tone: 'fats' },
    ],
    meals: [
      {
        id: 'sat-lunch',
        slot: 'Lunch',
        time: '12:30 PM',
        title: 'Tofu & Basil Bowl',
        description: 'Golden Tofu, Roasted Vegetables And Potatoes, Finished With Fresh Basil.',
        image: '/images/meal-lunch.jpg',
        kcal: 648,
        protein: 38,
        carbs: 70,
        fats: 24,
        ingredients: [
          { name: 'Firm Tofu', grams: 180 },
          { name: 'Roasted Potatoes', grams: 200 },
          { name: 'Mixed Vegetables', grams: 150 },
          { name: 'Avocado', grams: 50 },
          { name: 'Olive Oil', grams: 5 },
          { name: 'Basil Yogurt Dressing', grams: 40 },
        ],
        featured: true,
      },
      {
        id: 'sat-breakfast',
        slot: 'Breakfast',
        time: '08:15 AM',
        title: 'Berry Protein Oats',
        description: 'Warm oats with berries and protein.',
        image: '/images/meal-oats.jpg',
        kcal: 462,
        protein: 28,
        carbs: 54,
        fats: 12,
        ingredients: [],
      },
      {
        id: 'sat-dinner',
        slot: 'Dinner',
        time: '07:10 PM',
        title: 'Lemon Salmon Salad',
        description: 'Grilled salmon over greens with lemon.',
        image: '/images/meal-fish.jpg',
        kcal: 350,
        protein: 32,
        carbs: 18,
        fats: 16,
        ingredients: [],
      },
      {
        id: 'sat-snack',
        slot: 'Snack',
        time: '03:40 PM',
        title: 'Greek Yogurt & Berries',
        description: 'Creamy yogurt with fresh berries.',
        image: '/images/meal-yogurt.jpg',
        kcal: 190,
        protein: 14,
        carbs: 18,
        fats: 6,
        ingredients: [],
      },
    ],
  },
  {
    id: 'sun',
    label: 'Sunday',
    dateLabel: 'November 22',
    water: 1,
    macros: [
      { label: 'Calories', eaten: 1520, target: 2200, unit: 'Kcal', tone: 'calories' },
      { label: 'Protein', eaten: 105, target: 150, unit: 'G', tone: 'protein' },
      { label: 'Carbs', eaten: 160, target: 250, unit: 'G', tone: 'carbs' },
      { label: 'Fats', eaten: 48, target: 65, unit: 'G', tone: 'fats' },
    ],
    meals: [
      {
        id: 'sun-lunch',
        slot: 'Lunch',
        time: '01:00 PM',
        title: 'Salmon Plate',
        description: 'Oven salmon with roasted vegetables.',
        image: '/images/meal-evening.jpg',
        kcal: 520,
        protein: 36,
        carbs: 28,
        fats: 22,
        ingredients: [
          { name: 'Salmon', grams: 160 },
          { name: 'Vegetables', grams: 180 },
          { name: 'Olive Oil', grams: 8 },
        ],
        featured: true,
      },
      {
        id: 'sun-brunch',
        slot: 'Breakfast',
        time: '10:30 AM',
        title: 'Steak And Fries',
        description: 'Weekend brunch plate.',
        image: '/images/meal-steak.jpg',
        kcal: 780,
        protein: 42,
        carbs: 55,
        fats: 38,
        ingredients: [],
      },
      {
        id: 'sun-dinner',
        slot: 'Dinner',
        time: '07:00 PM',
        title: 'Pepperoni Pizza',
        description: 'Thin crust pepperoni pizza.',
        image: '/images/meal-pizza.jpg',
        kcal: 560,
        protein: 24,
        carbs: 58,
        fats: 24,
        ingredients: [],
      },
      {
        id: 'sun-snack',
        slot: 'Snack',
        time: '04:45 PM',
        title: 'Fruit Plate',
        description: 'Light fruit snack.',
        image: '/images/meal-fruit.jpg',
        kcal: 140,
        protein: 2,
        carbs: 32,
        fats: 1,
        ingredients: [],
      },
    ],
  },
];

@Component({
  selector: 'app-nutrition-overview',
  imports: [DecimalPipe],
  templateUrl: './nutrition-overview.component.html',
  styleUrl: './nutrition-overview.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NutritionOverviewComponent {
  protected readonly waterGoal = WATER_GOAL;
  protected readonly glassCount = GLASS_COUNT;
  protected readonly glassMl = GLASS_ML;

  private readonly dayIndex = signal(1);
  private readonly waterByDay = signal<Record<string, number>>(
    Object.fromEntries(DAYS.map((day) => [day.id, day.water])),
  );
  protected readonly selectedMealId = signal<string | null>(null);
  protected readonly loggedNote = signal(false);
  protected readonly portionNote = signal(false);

  protected readonly day = computed(() => DAYS[this.dayIndex()] ?? DAYS[1]);
  protected readonly macros = computed(() => this.day().macros);
  protected readonly featured = computed(() => {
    const meals = this.day().meals;
    const selected = meals.find((meal) => meal.id === this.selectedMealId());
    return selected ?? meals.find((meal) => meal.featured) ?? meals[0];
  });
  protected readonly otherMeals = computed(() =>
    this.day().meals.filter((meal) => meal.id !== this.featured().id),
  );
  protected readonly water = computed(() => this.waterByDay()[this.day().id] ?? 0);
  protected readonly glassesFilled = computed(() =>
    Math.min(GLASS_COUNT, Math.round((this.water() / WATER_GOAL) * GLASS_COUNT)),
  );
  protected readonly dateTitle = computed(() => {
    const index = this.dayIndex();
    if (index === 1) {
      return `Today, ${this.day().dateLabel}`;
    }
    return `${this.day().label}, ${this.day().dateLabel}`;
  });

  protected shiftDay(direction: -1 | 1): void {
    this.dayIndex.update((index) => Math.min(DAYS.length - 1, Math.max(0, index + direction)));
    this.selectedMealId.set(null);
    this.portionNote.set(false);
  }

  protected selectMeal(id: string): void {
    this.selectedMealId.set(id);
    this.portionNote.set(false);
  }

  protected macroPercent(macro: MacroCard): number {
    return Math.min(100, Math.round((macro.eaten / macro.target) * 100));
  }

  protected addWater(): void {
    const id = this.day().id;
    this.waterByDay.update((current) => ({
      ...current,
      [id]: Math.min(WATER_GOAL, Math.round(((current[id] ?? 0) + WATER_STEP) * 100) / 100),
    }));
  }

  protected logMeal(): void {
    this.loggedNote.set(true);
  }

  protected editPortion(): void {
    this.portionNote.set(true);
  }

  protected glassFilled(index: number): boolean {
    return index < this.glassesFilled();
  }
}
