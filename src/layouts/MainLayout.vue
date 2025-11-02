<template>
  <q-layout view="lHh Lpr lFf">
    <!-- 🔹 HEADER -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>

        <!-- Menu Button (for mobile) -->
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />

        <!-- Logo / Title -->
        <q-toolbar-title class="row items-center">
          <q-icon name="storefront" size="28px" class="q-mr-sm" />
          <span class="text-h6">Retailynx</span>
        </q-toolbar-title>

        <q-space />

        <!-- Profile / Settings -->
        <q-btn flat round dense icon="account_circle" size="lg">
          <q-menu>
            <q-list style="min-width: 150px">
              <q-item clickable v-ripple>
                <q-item-section>Profile</q-item-section>
              </q-item>
              <q-item clickable v-ripple>
                <q-item-section>Settings</q-item-section>
              </q-item>
              <q-separator />
              <q-item clickable v-ripple @click="logout">
                <q-item-section>Logout</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>

      <!-- Top Navigation Tabs -->
      <q-tabs align="left" dense class="bg-primary text-white">
        <q-route-tab to="/home" label="Home" icon="home" />
        <q-route-tab to="/inventory" label="Inventory" icon="warehouse" />

        <q-route-tab to="/billing" label="Billing" icon="receipt_long" />
        <q-route-tab to="/order" label="Orders" icon="shopping_cart" />
        <q-route-tab to="/credit" label="Credit" icon="account_balance_wallet" />
        <q-route-tab to="/report" label="Reports" icon="analytics" />
      </q-tabs>
    </q-header>

    <!-- 🔹 LEFT DRAWER (Sidebar) -->
    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      side="left"
      bordered
      class="bg-grey-1"
    >
      <q-list padding>
        <q-item-label header class="text-grey-8 text-bold">Main Menu</q-item-label>

        <q-item clickable v-ripple to="/home" exact active-class="bg-primary text-white">
          <q-item-section avatar><q-icon name="home" /></q-item-section>
          <q-item-section>Home</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/inventory" exact active-class="bg-primary text-white">
          <q-item-section avatar><q-icon name="warehouse" /></q-item-section>
          <q-item-section>Inventory</q-item-section>
        </q-item>


        <q-item clickable v-ripple to="/billing" exact active-class="bg-primary text-white">
          <q-item-section avatar><q-icon name="receipt_long" /></q-item-section>
          <q-item-section>Billing</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/order" exact active-class="bg-primary text-white">
          <q-item-section avatar><q-icon name="shopping_cart" /></q-item-section>
          <q-item-section>Orders</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/credit" exact active-class="bg-primary text-white">
          <q-item-section avatar><q-icon name="credit_score" /></q-item-section>
          <q-item-section>Credit</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/report" exact active-class="bg-primary text-white">
          <q-item-section avatar><q-icon name="analytics" /></q-item-section>
          <q-item-section>Reports</q-item-section>
        </q-item>
      </q-list>

      <q-separator spaced />
      <div class="text-center text-caption text-grey q-pa-sm">
        © 2025 Retailynx
      </div>
    </q-drawer>

    <!-- 🔹 MAIN CONTENT -->
    <q-page-container class="bg-grey-2">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const leftDrawerOpen = ref(false)
const $q = useQuasar()

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const logout = () => {
  $q.notify({ type: 'negative', message: 'Logged out successfully!' })
}
</script>

<style scoped>
.q-item {
  border-radius: 8px;
  margin: 2px 6px;
  transition: all 0.2s;
}
.q-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
}
.q-tabs {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
