const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '/', component: () => import('pages/IndexPage.vue') },
       { path: '/product', component: () => import('pages/modules/Product-Page.vue') },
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
