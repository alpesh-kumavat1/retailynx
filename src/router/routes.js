const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/home' },
       { path: '/home', component: () => import('pages/modules/Home-Page.vue') },
        { path: '/inventory', component: () => import('pages/modules/Inventory-Page.vue') },
         { path: '/billing', component: () => import('pages/modules/Billing-Page.vue') },
          { path: '/credit', component: () => import('pages/modules/Credit-Page.vue') },
           { path: '/order', component: () => import('pages/modules/Order-Page.vue') },
            { path: '/report', component: () => import('pages/modules/Report-Page.vue') }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
