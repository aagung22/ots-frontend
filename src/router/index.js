import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

const routes = [
  // Redirect default
  { path: "/", redirect: "/login" },

  // Auth pages (public)
  { path: "/login", component: () => import("../components/Login.vue") },
  { path: "/register", component: () => import("../components/Register.vue") },

  // Protected pages (requires login)
  {
    path: "/dashboard",
    component: () => import("../components/Dashboard.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/history",
    component: () => import("../components/History.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/entrykey",
    component: () => import("../components/EntryKey.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/prepare",
    component: () => import("../components/Prepare.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/profile",
    component: () => import("../components/Profile.vue"),
    meta: { requiresAuth: true }
  },

  // Fallback 404
  {
    path: "/:pathMatch(.*)*",
    redirect: "/login"
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// GLOBAL NAVIGATION GUARD
router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  // Jika butuh login tapi user belum login
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next("/login");
  }

  // Jika sudah login tapi masuk ke login/register ⇒ arahkan ke dashboard
  if ((to.path === "/login" || to.path === "/register") && auth.isAuthenticated) {
    return next("/dashboard");
  }

  next();
});

export default router;
