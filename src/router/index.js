import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import PostsView from '../views/PostsView.vue'
import PostDetailView from '../views/PostDetailView.vue'
import ModalsView from '../views/ModalsView.vue'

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
      component: AboutView //lazy loading:() => import('../views/AboutView.vue'),
    },{
      path: '/posts',
      name: 'posts',
      component: PostsView//() => import('../views/PostsView.vue'),
    },{
      path: '/postDetail/:id',
      name: 'postDetail',
      component: PostDetailView//() => import('../views/PostDetailView.vue'),
    },{
      path: '/modals',
      name: 'modals',
      component: ModalsView//() => import('../views/ModalsView.vue'),
    },
  ],
})

export default router
