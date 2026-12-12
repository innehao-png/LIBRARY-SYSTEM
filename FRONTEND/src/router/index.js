import Sigin from '@/components/auth/Sigin.vue'
import Sigout from '@/components/auth/Sigout.vue'
import MainLayout from '@/components/layouts/MainLayout.vue'
import Dashboard from '@/components/pages/Dashboard.vue'
import Member from '@/components/pages/members/Member.vue'
import Circulation from '@/components/pages/items/Circulation.vue'
import Attendance from '@/components/pages/reports/Attendance.vue'
import CheckInOut from '@/components/pages/public/CheckInOut.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "auth.signin",
      component: Sigin,
      meta: { guarded: false, title: "ចូលប្រើប្រាស់ប្រព័ន្ធបណ្ណាល័យ" },
    },
    {
      path: "/signout",
      name: "auth.signout",
      component: Sigout,
    },
    {
      path: "/npic-library",
      alias: ["/check-in", "/public"],
      name: "public.checkin",
      component: CheckInOut,
      meta: { title: "ប្រព័ន្ធគ្រប់គ្រងចូល / ចេញបណ្ណាល័យ" },
    },
    {
      path: "/admin",
      name: "main.layout",
      component: MainLayout,
      redirect: { name: "dashboard" },
      meta: { guarded: true },
      children: [
        {
          path: "dashboard",
          name: "dashboard",
          component: Dashboard,
          meta: { guarded: true, title: "ផ្ទាំងគ្រប់គ្រង Admin" },
        },
        {
          path: "members",
          name: "members",
          component: Member,
          meta: { guarded: true, title: "សមាជិក" },
        },
        {
          path: "circulation",
          name: "circulation",
          component: Circulation,
          meta: { guarded: true, title: "ខ្ចី / សងសៀវភៅ" },
        },
        {
          path: "reports/attendance",
          name: "reports.attendance",
          component: Attendance,
          meta: { guarded: true, title: "Library Visits & Student / Staff Statistics" },
        },
      ]
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/admin/dashboard",
    },
  ],
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = `${to.meta.title} - NPIC Library`
  }
})

export default router
