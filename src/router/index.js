import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import AccountPage from '../pages/AccountPage.vue'
import StatisticsPage from '../pages/StatisticsPage.vue'
import SettingPage from '../pages/SettingPage.vue'
import DailyLog from '../pages/account/pages/DailyLog.vue'
import CalendarLog from '../pages/account/pages/CalendarLog.vue'
import MonthlyLog from '../pages/account/pages/MonthlyLog.vue'
import SummaryPage from '../pages/account/pages/SummaryPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomePage
    },
    {
      path: '/account',
      component: AccountPage,
      redirect: '/account/daily',
      children: [
        { path: 'daily', component: DailyLog },
        { path: 'calendar', component: CalendarLog },
        { path: 'monthly', component: MonthlyLog },
        { path: 'summary', component: SummaryPage }
      ]
    },
    {
      path: '/stats',
      component: StatisticsPage
    },
    {
      path: '/settings',
      component: SettingPage
    }
  ]
})

export default router
