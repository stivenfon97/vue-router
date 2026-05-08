import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/Blog.vue'),
    },
    {
      path: '/blog/:post',
      name: 'post',
      component: () => import('../views/Post.vue'),
    },
    {
      path: '/user/:user/post/:post',
      name: 'user-post',
      component: () => import('../views/UserPost.vue'),
    },
    {
      path: '/compras/:orderId(\\d+)',
      name: 'order',
      component: () => import('../views/Order.vue'),
    },
    {
      path: '/compras/:productName(\\w+)',
      name: 'product',
      component: () => import('../views/Product.vue'),
    },
    {
      path: '/users/:userId(\\d+)?',
      name: 'users',
      component: () => import('../views/Users.vue'),
      children: [
        {
          path: '',
          // name: 'user-profile',
          component: () => import('../views/users/Index.vue'),
        },
        {
          path: 'profile',
          // name: 'user-profile',
          component: () => import('../views/users/Profile.vue'),
        },
        {
          path: 'courses',
          // name: 'user-courses',
          component: () => import('../views/users/Courses.vue'),
        }
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue'),
    }
  ],
})

export default router
