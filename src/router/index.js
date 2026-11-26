import { createRouter, createWebHistory } from 'vue-router'
import { posts } from '@/data/blog.js'

const SITE = 'https://taimeade.com'
const DEFAULT_DESCRIPTION =
  'Tai Meade is a software engineer building Angel at Legna Software. Portfolio, projects, blog, and web design services for small businesses.'

// The site used to use #/ addresses (taimeade.com/#/blog). Links to those
// still exist (resume, flyers, old /#/review links sent to clients), so turn
// them into the real address before the router reads the URL.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Tai Meade' },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('@/views/BlogView.vue'),
    meta: {
      title: 'Blog — Tai Meade',
      description: 'Posts from Tai Meade on software engineering, career, and life.',
    },
  },
  {
    path: '/blog/:slug',
    name: 'blog-post',
    component: () => import('@/views/BlogPostView.vue'),
    meta: { title: 'Blog — Tai Meade' },
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/views/ServicesView.vue'),
    meta: {
      title: 'Services — Tai Meade',
      description:
        'Professional websites for small businesses, designed and built by Tai Meade: service listings, reviews, and quote request forms.',
    },
  },
  {
    // Shareable private link sent to clients after a project — intentionally
    // not linked from the nav, and kept out of search results.
    path: '/review',
    name: 'review',
    component: () => import('@/views/ReviewView.vue'),
    meta: { title: 'Leave a Review — Tai Meade', noindex: true },
  },
  // Catch-all — redirect old routes and any unknown paths to home
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// Find or create a <meta>/<link> tag in <head> and set one attribute on it.
function headTag(tag, key, keyValue, attr, value) {
  let el = document.head.querySelector(`${tag}[${key}="${keyValue}"]`)
  if (value == null) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(key, keyValue)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

// Page title, description and canonical address for search engines.
router.afterEach((to) => {
  const post = to.name === 'blog-post' ? posts.find((p) => p.slug === to.params.slug) : null
  const title = post ? `${post.title} — Tai Meade` : (to.meta.title ?? 'Tai Meade')
  const description = post?.description ?? to.meta.description ?? DEFAULT_DESCRIPTION

  document.title = title
  headTag('meta', 'name', 'description', 'content', description)
  headTag('meta', 'property', 'og:title', 'content', title)
  headTag('meta', 'property', 'og:description', 'content', description)
  headTag('meta', 'property', 'og:url', 'content', SITE + to.path)
  headTag('link', 'rel', 'canonical', 'href', SITE + to.path)
  const missingPost = to.name === 'blog-post' && !post
  headTag('meta', 'name', 'robots', 'content', to.meta.noindex || missingPost ? 'noindex' : null)
})

export default router
