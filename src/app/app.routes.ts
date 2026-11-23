import { Routes } from '@angular/router';
import { adminGuard } from './core/auth/admin.guard';
import { authGuard } from './core/auth/auth.guard';
import { ExerciseMediaPageComponent } from './pages/admin/exercise-media/exercise-media-page.component';
import { ClassBookingPageComponent } from './pages/classes/class-booking-page.component';
import { ClassSchedulePageComponent } from './pages/class-schedule/class-schedule-page.component';
import { DashboardPageComponent } from './pages/dashboard/dashboard-page.component';
import { HomePageComponent } from './pages/home/home-page.component';
import { LeaderboardPageComponent } from './pages/leaderboard/leaderboard-page.component';
import { LoginPageComponent } from './pages/login/login-page.component';
import { MessagesPageComponent } from './pages/messages/messages-page.component';
import { NutritionPageComponent } from './pages/nutrition/nutrition-page.component';
import { OnboardingPageComponent } from './pages/onboarding/onboarding-page.component';
import { ProfilePageComponent } from './pages/profile/profile-page.component';
import { ProgressPageComponent } from './pages/progress/progress-page.component';
import { SignupPageComponent } from './pages/signup/signup-page.component';
import { WorkoutFiltersPageComponent } from './pages/workout-filters/workout-filters-page.component';
import { WorkoutPageComponent } from './pages/workout/workout-page.component';
import { WorkoutsPageComponent } from './pages/workouts/workouts-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'login', component: LoginPageComponent },
  { path: 'signup', component: SignupPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: 'workouts', component: WorkoutsPageComponent, canActivate: [authGuard] },
  { path: 'workouts/filters', component: WorkoutFiltersPageComponent, canActivate: [authGuard] },
  { path: 'workouts/:id', component: WorkoutPageComponent, canActivate: [authGuard] },
  { path: 'schedule', component: ClassSchedulePageComponent, canActivate: [authGuard] },
  { path: 'classes', component: ClassBookingPageComponent, canActivate: [authGuard] },
  { path: 'classes/:id', component: ClassBookingPageComponent, canActivate: [authGuard] },
  { path: 'progress', component: ProgressPageComponent, canActivate: [authGuard] },
  { path: 'nutrition', component: NutritionPageComponent, canActivate: [authGuard] },
  { path: 'messages', component: MessagesPageComponent, canActivate: [authGuard] },
  { path: 'leaderboard', component: LeaderboardPageComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfilePageComponent, canActivate: [authGuard] },
  {
    path: 'admin/exercise-videos',
    component: ExerciseMediaPageComponent,
    canActivate: [authGuard, adminGuard],
  },
  { path: 'onboarding', component: OnboardingPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
