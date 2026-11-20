import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface Macro {
  label: string;
  eaten: number;
  target: number;
}

interface FoodItem {
  name: string;
  kcal: number;
}

interface Meal {
  name: string;
  time: string;
  image: string;
  items: FoodItem[];
}

interface DayMenu {
  id: string;
  short: string;
  label: string;
  date: string;
  water: number;
  macros: Macro[];
  meals: Meal[];
}

const DAILY_KCAL_GOAL = 2200;
const WATER_GOAL_LITRES = 2.5;
const WATER_STEP_LITRES = 0.25;
const WEEKDAY_IDS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function meal(name: string, time: string, image: string, food: string, kcal: number): Meal {
  return { name, time, image: `/images/${image}`, items: [{ name: food, kcal }] };
}

function macros(protein: number, carbs: number, fats: number): Macro[] {
  return [
    { label: 'Protein', eaten: protein, target: 150 },
    { label: 'Carbs', eaten: carbs, target: 250 },
    { label: 'Fats', eaten: fats, target: 65 },
  ];
}

const WEEK: DayMenu[] = [
  {
    id: 'mon',
    short: 'Mon',
    label: 'Monday',
    date: '16 Nov',
    water: 1.25,
    macros: macros(118, 186, 48),
    meals: [
      meal('Breakfast', '07:30', 'meal-breakfast.jpg', 'Berry bowl', 410),
      meal('Lunch', '12:45', 'meal-lunch.jpg', 'Roasted chicken', 560),
      meal('Snack', '15:40', 'meal-snack.jpg', 'Berry smoothie', 160),
      meal('Dinner', '19:00', 'meal-night.jpg', 'Tomato basil pasta', 480),
    ],
  },
  {
    id: 'tue',
    short: 'Tue',
    label: 'Tuesday',
    date: '17 Nov',
    water: 1.75,
    macros: macros(124, 210, 52),
    meals: [
      meal('Breakfast', '08:00', 'meal-pancakes.jpg', 'Pancakes with berries', 520),
      meal('Lunch', '13:00', 'meal-poke.jpg', 'Caesar salad', 440),
      meal('Snack', '16:10', 'meal-fruit.jpg', 'Fruit plate', 150),
      meal('Dinner', '19:15', 'meal-fish.jpg', 'Grilled salmon', 590),
    ],
  },
  {
    id: 'wed',
    short: 'Wed',
    label: 'Wednesday',
    date: '18 Nov',
    water: 2,
    macros: macros(136, 198, 58),
    meals: [
      meal('Breakfast', '07:20', 'meal-midmorning.jpg', 'Avocado toast with eggs', 470),
      meal('Lunch', '12:30', 'meal-tacos.jpg', 'Chicken burrito', 610),
      meal('Snack', '15:50', 'meal-snack.jpg', 'Berry smoothie', 160),
      meal('Dinner', '18:50', 'meal-steak.jpg', 'Steak and asparagus', 620),
    ],
  },
  {
    id: 'thu',
    short: 'Thu',
    label: 'Thursday',
    date: '19 Nov',
    water: 1.5,
    macros: macros(121, 176, 44),
    meals: [
      meal('Breakfast', '07:40', 'meal-yogurt.jpg', 'Smoothie bowl', 400),
      meal('Lunch', '13:10', 'meal-afternoon.jpg', 'Greek salad', 390),
      meal('Snack', '16:00', 'meal-fruit.jpg', 'Fruit plate', 140),
      meal('Dinner', '19:20', 'meal-sushi.jpg', 'Sushi set', 650),
    ],
  },
  {
    id: 'fri',
    short: 'Fri',
    label: 'Friday',
    date: '20 Nov',
    water: 1.5,
    macros: macros(112, 168, 55),
    meals: [
      meal('Breakfast', '08:10', 'meal-snack.jpg', 'Berry smoothie', 300),
      meal('Lunch', '12:40', 'meal-soup.jpg', 'Tomato soup and bread', 360),
      meal('Snack', '16:20', 'meal-fruit.jpg', 'Fruit plate', 150),
      meal('Dinner', '19:30', 'meal-burger.jpg', 'Cheeseburger', 690),
    ],
  },
  {
    id: 'sat',
    short: 'Sat',
    label: 'Saturday',
    date: '21 Nov',
    water: 2.25,
    macros: macros(140, 190, 60),
    meals: [
      meal('Breakfast', '09:00', 'meal-fruit.jpg', 'Fruit plate', 280),
      meal('Lunch', '13:20', 'meal-rice.jpg', 'Vegetable couscous', 470),
      meal('Snack', '16:30', 'meal-snack.jpg', 'Berry smoothie', 170),
      meal('Dinner', '19:10', 'meal-eggs.jpg', 'Chicken biryani', 720),
    ],
  },
  {
    id: 'sun',
    short: 'Sun',
    label: 'Sunday',
    date: '22 Nov',
    water: 1,
    macros: macros(132, 220, 62),
    meals: [
      meal('Brunch', '10:30', 'meal-oats.jpg', 'Steak and fries', 780),
      meal('Lunch', '14:00', 'meal-evening.jpg', 'Salmon plate', 520),
      meal('Snack', '16:45', 'meal-fruit.jpg', 'Fruit plate', 140),
      meal('Dinner', '19:00', 'meal-pizza.jpg', 'Pepperoni pizza', 560),
    ],
  },
];

function mealKcal(entry: Meal): number {
  return entry.items.reduce((sum, item) => sum + item.kcal, 0);
}

function currentDayId(): string {
  return WEEKDAY_IDS[new Date().getDay()];
}

@Component({
  selector: 'app-nutrition-overview',
  imports: [DecimalPipe],
  templateUrl: './nutrition-overview.component.html',
  styleUrl: './nutrition-overview.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NutritionOverviewComponent {
  protected readonly days = WEEK;
  protected readonly todayId = currentDayId();
  protected readonly goalKcal = DAILY_KCAL_GOAL;
  protected readonly waterGoal = WATER_GOAL_LITRES;

  protected readonly selectedId = signal(this.todayId);
  private readonly waterByDay = signal<Record<string, number>>(
    Object.fromEntries(WEEK.map((day) => [day.id, day.water])),
  );

  protected readonly day = computed(
    () => this.days.find((entry) => entry.id === this.selectedId()) ?? this.days[0],
  );
  protected readonly meals = computed(() => this.day().meals);
  protected readonly macros = computed(() => this.day().macros);
  protected readonly eatenKcal = computed(() => this.meals().reduce((sum, entry) => sum + mealKcal(entry), 0));
  protected readonly leftKcal = computed(() => this.goalKcal - this.eatenKcal());
  protected readonly eatenPercent = computed(() =>
    Math.min(100, Math.round((this.eatenKcal() / this.goalKcal) * 100)),
  );

  protected readonly water = computed(() => this.waterByDay()[this.selectedId()] ?? 0);
  protected readonly waterPercent = computed(() =>
    Math.min(100, Math.round((this.water() / WATER_GOAL_LITRES) * 100)),
  );

  protected selectDay(id: string): void {
    this.selectedId.set(id);
  }

  protected macroPercent(macro: Macro): number {
    return Math.min(100, Math.round((macro.eaten / macro.target) * 100));
  }

  protected mealTotal(entry: Meal): number {
    return mealKcal(entry);
  }

  protected addWater(): void {
    const id = this.selectedId();
    this.waterByDay.update((current) => ({
      ...current,
      [id]: Math.min(WATER_GOAL_LITRES, Math.round(((current[id] ?? 0) + WATER_STEP_LITRES) * 100) / 100),
    }));
  }
}
