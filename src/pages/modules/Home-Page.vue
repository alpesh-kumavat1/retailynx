<template>
  <q-page class="dashboard-page q-pa-lg">

    <!-- 🔹 Greeting -->
    <div class="text-h4 text-primary q-mb-md">
      👋 Welcome back, <strong>SmartShop Owner!</strong>
    </div>
    <div class="text-subtitle2 text-grey-7 q-mb-lg">
      Here's your shop summary and quick insights for today 🚀
    </div>

    <!-- 🔹 Summary Cards -->
    <div class="row q-col-gutter-lg q-mb-xl">
      <div
        class="col-3"
        v-for="card in summaryCards"
        :key="card.title"
      >
        <q-card
          class="summary-card text-white"
          :class="card.bg"
          @mouseover="hoverCard = card.title"
          @mouseleave="hoverCard = null"
          :style="hoverCard === card.title ? 'transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.2)' : ''"
        >
          <q-card-section class="q-pa-md relative-position">
            <div class="text-subtitle2 opacity-70">{{ card.title }}</div>
            <div class="text-h5 q-mt-sm">{{ card.value }}</div>
            <q-icon :name="card.icon" size="48px" class="absolute-top-right q-ma-sm opacity-20" />
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- 🔹 Quick Actions -->
    <div class="text-h6 text-grey-8 q-mb-md">⚡ Quick Actions</div>
    <div class="row justify-around q-mb-xl">
      <q-btn
        v-for="btn in quickActions"
        :key="btn.label"
        :color="btn.color"
        :icon="btn.icon"
        :label="btn.label"
        size="lg"
        unelevated
        class="q-pa-sm q-px-lg text-white shadow-2 hover-grow"
        @click="goTo(btn.page)"
      />
    </div>

    <!-- 🔹 Recent Orders -->
    <q-card flat bordered class="q-pa-md shadow-1 bg-white">
      <div class="row items-center justify-between q-mb-sm">
        <div class="text-h6">🧾 Recent Orders</div>
        <q-btn flat color="primary" icon="visibility" label="View All" size="sm" @click="goTo('orders')" />
      </div>
      <q-separator />
      <q-table
        :rows="recentOrders"
        :columns="orderColumns"
        row-key="id"
        flat
        separator="horizontal"
        dense
      >
        <template v-slot:body-cell-status="props">
          <q-td :props="props">
            <q-badge
              :color="props.row.status === 'Delivered' ? 'positive' : props.row.status === 'Pending' ? 'warning' : 'grey'"
              align="middle"
            >
              {{ props.row.status }}
            </q-badge>
          </q-td>
        </template>
      </q-table>
    </q-card>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const hoverCard = ref(null)

const summaryCards = [
  { title: 'Total Products', value: 120, icon: 'inventory', bg: 'bg-primary' },
  { title: 'Low Stock', value: 8, icon: 'warning', bg: 'bg-negative' },
  { title: 'Orders Today', value: 23, icon: 'shopping_cart', bg: 'bg-secondary' },
  { title: 'Total Revenue', value: '₹52,400', icon: 'currency_rupee', bg: 'bg-positive' }
]

const quickActions = [
  { label: 'Add Product', icon: 'add_circle', color: 'primary', page: 'inventory' },
  { label: 'New Bill', icon: 'point_of_sale', color: 'secondary', page: 'billing' },
  { label: 'New Order', icon: 'shopping_bag', color: 'accent', page: 'orders' },
  { label: 'View Reports', icon: 'assessment', color: 'positive', page: 'reports' }
]

const recentOrders = ref([
  { id: 1, customer: 'Ravi Sharma', total: 550, status: 'Delivered', date: '2025-11-01' },
  { id: 2, customer: 'Anita Singh', total: 320, status: 'Pending', date: '2025-11-02' },
  { id: 3, customer: 'Rohan Patel', total: 740, status: 'Delivered', date: '2025-11-02' },
  { id: 4, customer: 'Sneha Mehta', total: 410, status: 'Processing', date: '2025-11-02' }
])

const orderColumns = [
  { name: 'customer', label: 'Customer', field: 'customer', align: 'left' },
  { name: 'total', label: 'Total (₹)', field: 'total' },
  { name: 'status', label: 'Status', field: 'status' },
  { name: 'date', label: 'Date', field: 'date' }
]

const goTo = (page) => {
  alert(`Navigate to ${page} module 🚀`)
}
</script>

<style scoped>
.dashboard-page {
  background: linear-gradient(180deg, #f9fafb 0%, #ffffff 100%);
  min-height: 100vh;
}

.summary-card {
  transition: all 0.25s ease-in-out;
  border-radius: 16px;
  cursor: pointer;
}

.hover-grow:hover {
  transform: scale(1.05);
  transition: all 0.2s ease-in-out;
}

.q-table {
  border-radius: 12px;
}

.q-badge {
  font-weight: 600;
  text-transform: capitalize;
}

.opacity-70 {
  opacity: 0.7;
}
.opacity-20 {
  opacity: 0.2;
}
</style>
