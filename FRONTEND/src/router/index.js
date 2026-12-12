import Sigin from '@/components/auth/Sigin.vue'
import Sigout from '@/components/auth/Sigout.vue'
import MainLayout from '@/components/layouts/MainLayout.vue'
import Dashboard from '@/components/pages/Dashboard.vue'
import Member from '@/components/pages/members/Member.vue'
import Circulation from '@/components/pages/items/Circulation.vue'
import Attendance from '@/components/pages/reports/Attendance.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "auth.signin",
      component: Sigin,
      meta: { guarded: false },
    },
    {
      path: "/signout",
      name: "auth.signout",
      component: Sigout,
    },
    {
      path: "/",
      name: "main.layout",
      component: MainLayout,
      redirect: { name: "dashboard" },
      children: [
        {
          path: "dashboard",
          name: "dashboard",
          component: Dashboard,
        },
        {
          path: "members",
          name: "members",
          component: Member,
        },
        {
          path: "circulation",
          name: "circulation",
          component: Circulation,
        },
        {
          path: "reports/attendance",
          name: "reports.attendance",
          component: Attendance,
        },
      ]
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/dashboard",
    },
  ],
})

export default router
