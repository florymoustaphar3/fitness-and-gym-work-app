import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';

export type ClassCategory = 'Strength' | 'HIIT' | 'Yoga' | 'Mobility' | 'Cardio';

export interface GymClass {
  id: string;
  name: string;
  time: string;
  minutes: number;
  category: ClassCategory;
  coach: string;
  coachImage: string;
  coachTitle: string;
  studio: string;
  format: string;
  level: string;
  spots: number;
  workoutId: string;
  image: string;
  description: string;
  included: boolean;
}

export interface DaySchedule {
  id: string;
  short: string;
  label: string;
  date: string;
  fullDate: string;
  classes: GymClass[];
}

export interface ScheduledClass {
  session: GymClass;
  day: DaySchedule;
}

const BOOKED_KEY = 'fitmaker.bookedClasses';

const SAM = { coach: 'Sam Cole', coachImage: '/images/trainer-sam.jpg', coachTitle: 'Certified Personal Trainer' };
const MICHAEL = {
  coach: 'Michael Harris',
  coachImage: '/images/trainer-michael.jpg',
  coachTitle: 'HIIT Coach',
};
const JOHN = {
  coach: 'John Anderson',
  coachImage: '/images/trainer-john.jpg',
  coachTitle: 'Mobility Specialist',
};
const TOM = { coach: 'Tom Blake', coachImage: '/images/trainer-tom.jpg', coachTitle: 'Strength Coach' };

type Trainer = typeof SAM;

function gymClass(
  id: string,
  name: string,
  time: string,
  minutes: number,
  category: ClassCategory,
  trainer: Trainer,
  studio: string,
  format: string,
  level: string,
  spots: number,
  workoutId: string,
  image: string,
  description: string,
  included = true,
): GymClass {
  return {
    id,
    name,
    time,
    minutes,
    category,
    studio,
    format,
    level,
    spots,
    workoutId,
    image,
    description,
    included,
    ...trainer,
  };
}

const POWER_DESC =
  'A full-body group session built around controlled lifts, great form and shared energy.';
const HIIT_DESC = 'Short intervals, big effort. Cardio work that keeps you moving with the group.';
const FLOW_DESC = 'Slow mobility and breath work to reset joints after heavier training days.';
const YOGA_DESC = 'Guided flows that stretch, stabilize, and leave you ready for the next session.';

const WEEK: DaySchedule[] = [
  {
    id: 'mon',
    short: 'Mon',
    label: 'Monday',
    date: '23 Nov',
    fullDate: 'Monday, November 23, 2026',
    classes: [
      gymClass(
        'mon-power-am',
        'Power Strength',
        '07:00 AM',
        45,
        'Strength',
        SAM,
        'Studio A',
        'Live Online',
        'All Levels',
        14,
        'upper-body-strength',
        '/images/service-weight.jpg',
        POWER_DESC,
      ),
      gymClass(
        'mon-hiit',
        'HIIT Club',
        '12:00 PM',
        30,
        'HIIT',
        MICHAEL,
        'Studio A',
        'Live Online',
        'Intermediate',
        5,
        'hiit-express',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'mon-power-pm',
        'Power Strength',
        '06:00 PM',
        45,
        'Strength',
        SAM,
        'Studio A',
        'Live Online',
        'All Levels',
        8,
        'upper-body-strength',
        '/images/service-weight.jpg',
        POWER_DESC,
      ),
      gymClass(
        'mon-flow',
        'Mobility Flow',
        '07:00 AM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        12,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
      gymClass(
        'mon-yoga',
        'Evening Yoga',
        '08:00 PM',
        40,
        'Yoga',
        JOHN,
        'Recovery room',
        'Live Online',
        'Beginner',
        16,
        'recover-reset',
        '/images/blog-motivation.jpg',
        YOGA_DESC,
      ),
    ],
  },
  {
    id: 'tue',
    short: 'Tue',
    label: 'Tuesday',
    date: '24 Nov',
    fullDate: 'Tuesday, November 24, 2026',
    classes: [
      gymClass(
        'tue-power',
        'Power Strength',
        '07:00 AM',
        45,
        'Strength',
        SAM,
        'Floor',
        'Live Online',
        'All Levels',
        10,
        'dumbbell-push',
        '/images/service-weight.jpg',
        POWER_DESC,
      ),
      gymClass(
        'tue-hiit',
        'HIIT Club',
        '12:00 PM',
        30,
        'HIIT',
        MICHAEL,
        'Studio A',
        'Live Online',
        'Intermediate',
        9,
        'hiit-express',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'tue-flow',
        'Mobility Flow',
        '06:00 PM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        11,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
      gymClass(
        'tue-yoga',
        'Morning Yoga',
        '08:00 AM',
        40,
        'Yoga',
        JOHN,
        'Recovery room',
        'Live Online',
        'Beginner',
        15,
        'recover-reset',
        '/images/blog-motivation.jpg',
        YOGA_DESC,
      ),
    ],
  },
  {
    id: 'wed',
    short: 'Wed',
    label: 'Wednesday',
    date: '25 Nov',
    fullDate: 'Wednesday, November 25, 2026',
    classes: [
      gymClass(
        'wed-power',
        'Power Strength',
        '06:00 PM',
        45,
        'Strength',
        TOM,
        'Studio B',
        'Live Online',
        'All Levels',
        7,
        'back-biceps',
        '/images/service-muscle.jpg',
        POWER_DESC,
      ),
      gymClass(
        'wed-hiit',
        'HIIT Club',
        '07:00 AM',
        30,
        'HIIT',
        MICHAEL,
        'Track',
        'In Studio',
        'Intermediate',
        12,
        'tempo-run',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'wed-flow',
        'Mobility Flow',
        '12:00 PM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        14,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
      gymClass(
        'wed-cardio',
        'Tempo Run',
        '06:30 AM',
        35,
        'Cardio',
        MICHAEL,
        'Track',
        'In Studio',
        'Intermediate',
        18,
        'tempo-run',
        '/images/service-gym.jpg',
        'Steady pace work outdoors with form cues from the coach.',
      ),
    ],
  },
  {
    id: 'thu',
    short: 'Thu',
    label: 'Thursday',
    date: '26 Nov',
    fullDate: 'Thursday, November 26, 2026',
    classes: [
      gymClass(
        'thu-power',
        'Power Strength',
        '12:00 PM',
        45,
        'Strength',
        SAM,
        'Floor',
        'Live Online',
        'All Levels',
        9,
        'row-power',
        '/images/service-weight.jpg',
        POWER_DESC,
      ),
      gymClass(
        'thu-hiit',
        'HIIT Club',
        '06:45 AM',
        30,
        'HIIT',
        MICHAEL,
        'Studio A',
        'Live Online',
        'Intermediate',
        6,
        'hiit-express',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'thu-yoga',
        'Evening Yoga',
        '07:00 PM',
        40,
        'Yoga',
        JOHN,
        'Recovery room',
        'Live Online',
        'Beginner',
        13,
        'recover-reset',
        '/images/blog-motivation.jpg',
        YOGA_DESC,
      ),
      gymClass(
        'thu-flow',
        'Mobility Flow',
        '01:00 PM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        10,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
    ],
  },
  {
    id: 'fri',
    short: 'Fri',
    label: 'Friday',
    date: '27 Nov',
    fullDate: 'Friday, November 27, 2026',
    classes: [
      gymClass(
        'fri-power',
        'Power Strength',
        '07:15 AM',
        45,
        'Strength',
        SAM,
        'Floor',
        'Live Online',
        'All Levels',
        7,
        'upper-body-strength',
        '/images/service-weight.jpg',
        POWER_DESC,
      ),
      gymClass(
        'fri-legs',
        'Leg Day Builder',
        '12:00 PM',
        50,
        'Strength',
        TOM,
        'Studio B',
        'In Studio',
        'Intermediate',
        6,
        'leg-day',
        '/images/service-muscle.jpg',
        'Lower-body strength with controlled tempo and coach cues.',
      ),
      gymClass(
        'fri-hiit',
        'HIIT Club',
        '06:00 PM',
        30,
        'HIIT',
        MICHAEL,
        'Studio A',
        'Live Online',
        'Intermediate',
        8,
        'hiit-express',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'fri-flow',
        'Mobility Flow',
        '06:45 PM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        13,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
    ],
  },
  {
    id: 'sat',
    short: 'Sat',
    label: 'Saturday',
    date: '28 Nov',
    fullDate: 'Saturday, November 28, 2026',
    classes: [
      gymClass(
        'sat-full',
        'Full Body Foundation',
        '08:00 AM',
        45,
        'Strength',
        TOM,
        'Studio A',
        'In Studio',
        'Beginner',
        16,
        'full-body-foundation',
        '/images/service-gym.jpg',
        'A balanced strength session for the whole body.',
      ),
      gymClass(
        'sat-hiit',
        'HIIT Club',
        '10:00 AM',
        30,
        'HIIT',
        MICHAEL,
        'Studio A',
        'Live Online',
        'Intermediate',
        10,
        'hiit-express',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'sat-yoga',
        'Weekend Yoga',
        '09:00 AM',
        45,
        'Yoga',
        JOHN,
        'Recovery room',
        'Live Online',
        'All Levels',
        18,
        'recover-reset',
        '/images/blog-motivation.jpg',
        YOGA_DESC,
      ),
      gymClass(
        'sat-flow',
        'Mobility Flow',
        '04:00 PM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        14,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
    ],
  },
  {
    id: 'sun',
    short: 'Sun',
    label: 'Sunday',
    date: '29 Nov',
    fullDate: 'Sunday, November 29, 2026',
    classes: [
      gymClass(
        'sun-yoga',
        'Morning Yoga',
        '09:00 AM',
        40,
        'Yoga',
        JOHN,
        'Recovery room',
        'Live Online',
        'Beginner',
        20,
        'recover-reset',
        '/images/blog-motivation.jpg',
        YOGA_DESC,
      ),
      gymClass(
        'sun-flow',
        'Mobility Flow',
        '10:00 AM',
        30,
        'Mobility',
        JOHN,
        'Recovery room',
        'In Studio',
        'All Levels',
        16,
        'mobility-flow',
        '/images/service-home.jpg',
        FLOW_DESC,
      ),
      gymClass(
        'sun-hiit',
        'HIIT Club',
        '11:30 AM',
        30,
        'HIIT',
        MICHAEL,
        'Studio A',
        'Live Online',
        'Intermediate',
        10,
        'hiit-express',
        '/images/blog-hiit.jpg',
        HIIT_DESC,
      ),
      gymClass(
        'sun-power',
        'Power Strength',
        '05:00 PM',
        45,
        'Strength',
        SAM,
        'Floor',
        'Live Online',
        'All Levels',
        8,
        'row-power',
        '/images/service-weight.jpg',
        POWER_DESC,
      ),
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class ClassBookingService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly bookedIds = signal<ReadonlySet<string>>(new Set());

  readonly days = WEEK;
  readonly bookedCount = computed(() => this.bookedIds().size);

  constructor() {
    afterNextRender(() => this.restore());
  }

  classById(id: string): ScheduledClass | undefined {
    for (const day of this.days) {
      const session = day.classes.find((item) => item.id === id);
      if (session) {
        return { session, day };
      }
    }
    return undefined;
  }

  isBooked(id: string): boolean {
    return this.bookedIds().has(id);
  }

  spotsLeft(session: GymClass): number {
    return Math.max(0, session.spots - (this.isBooked(session.id) ? 1 : 0));
  }

  book(id: string): string | null {
    const match = this.classById(id);
    if (!match) {
      return 'That class is not on this week’s schedule.';
    }
    if (this.isBooked(id)) {
      return null;
    }
    if (this.spotsLeft(match.session) === 0) {
      return 'This class is full.';
    }
    this.update(id, true);
    return null;
  }

  cancel(id: string): void {
    if (this.isBooked(id)) {
      this.update(id, false);
    }
  }

  private update(id: string, booked: boolean): void {
    const next = new Set(this.bookedIds());
    if (booked) {
      next.add(id);
    } else {
      next.delete(id);
    }
    this.bookedIds.set(next);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(BOOKED_KEY, JSON.stringify([...next]));
    }
  }

  private restore(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const raw = localStorage.getItem(BOOKED_KEY);
    if (!raw) {
      return;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.bookedIds.set(new Set(parsed.filter((id): id is string => typeof id === 'string')));
      }
    } catch {
      localStorage.removeItem(BOOKED_KEY);
    }
  }
}
