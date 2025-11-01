<template>
  <q-layout view="hHh lpR fFf">

    <q-header elevated class="bg-primary text-white" height-hint="98">
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>
        Retailynx
        </q-toolbar-title>
      </q-toolbar>

      <q-tabs align="left">
        <q-route-tab to="/product" label="Product" />
        <q-route-tab to="/inventory" label="Inventory" />
        <q-route-tab to="/credit" label="Credit" />
         <q-route-tab to="/billing" label="Billing" />
        <q-route-tab to="/order" label="Order" />
        <q-route-tab to="/report" label="Reports" />
      </q-tabs>
    </q-header>

    <q-drawer show-if-above v-model="leftDrawerOpen" side="left" bordered>
     
         <q-list>
  <q-item clickable v-ripple to="/product">
    <q-item-section avatar>
      <q-icon name="inventory_2" />
    </q-item-section>
    <q-item-section>Products</q-item-section>
  </q-item>

  <q-item clickable v-ripple  to="/inventory">
    <q-item-section avatar>
      <q-icon name="warehouse" />
    </q-item-section>
    <q-item-section>Inventory</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/billing">
    <q-item-section avatar>
      <q-icon name="receipt_long" />
    </q-item-section>
    <q-item-section>Billing</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/credit">
    <q-item-section avatar>
      <q-icon name="credit_score" />
    </q-item-section>
    <q-item-section>Credit</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/order">
    <q-item-section avatar>
      <q-icon name="shopping_cart" />
    </q-item-section>
    <q-item-section>Orders</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/report">
    <q-item-section avatar>
      <q-icon name="analytics" />
    </q-item-section>
    <q-item-section>Reports</q-item-section>
  </q-item>
</q-list>

    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script>
import { ref } from 'vue'

export default {
  setup () {
    const leftDrawerOpen = ref(false)

    return {
      leftDrawerOpen,
      toggleLeftDrawer () {
        leftDrawerOpen.value = !leftDrawerOpen.value
      }
    }
  }
}
</script>