<template>
  <q-page class="q-pa-md">
    <!-- 🧭 Header -->
    <div class="text-h5 text-weight-bold q-mb-md">📊 Shop Reports & Analytics</div>

    <!-- 🔹 Time Range Tabs -->
    <q-tabs v-model="timeRange" class="text-primary q-mb-md" align="justify" active-color="primary">
      <q-tab name="today" label="Today" />
      <q-tab name="week" label="This Week" />
      <q-tab name="month" label="This Month" />
      <q-tab name="year" label="This Year" />
    </q-tabs>

    <!-- 🔹 Summary Cards -->
    <div class="row q-col-gutter-md q-mb-md">
      <div v-for="card in filteredSummaryCards" :key="card.label" class="col">
        <q-card flat bordered class="q-pa-md text-center" style="border-radius: 12px;">
          <q-icon :name="card.icon" size="40px" :color="card.color" />
          <div class="text-h6 q-mt-sm">{{ card.label }}</div>
          <div class="text-subtitle1 text-bold">{{ card.value }}</div>
        </q-card>
      </div>
    </div>

    <!-- 📈 Sales & Category Charts -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-6">
        <q-card flat bordered class="q-pa-md">
          <div class="text-h6 q-mb-sm">📆 Sales Trend</div>
          <Line :data="salesChartData" :options="chartOptions" height="220" />
        </q-card>
      </div>
      <div class="col-6">
        <q-card flat bordered class="q-pa-md">
          <div class="text-h6 q-mb-sm">📦 Category-wise Sales</div>
          <Pie :data="categoryChartData" :options="chartOptions" height="220" />
        </q-card>
      </div>
    </div>

    <!-- 🏆 Top Products & Daily Report -->
    <div class="row q-col-gutter-md">
      <div class="col-6">
        <q-card flat bordered class="q-pa-md">
          <div class="text-h6 q-mb-sm">🔥 Today’s Top Products</div>
          <q-list bordered>
            <q-item v-for="p in topProducts" :key="p.name">
              <q-item-section>
                <q-item-label>{{ p.name }}</q-item-label>
                <q-item-label caption>Sold: {{ p.qty }}</q-item-label>
              </q-item-section>
              <q-item-section side>
                <div class="text-bold text-positive">₹{{ p.revenue }}</div>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>

      <div class="col-6">
        <q-card flat bordered class="q-pa-md">
          <div class="row items-center justify-between">
            <div class="text-h6">📅 Daily Reports</div>
            <q-btn color="primary" flat icon="visibility" label="View Details" @click="showDayDialog = true" />
          </div>
          <Line :data="dailyProfitChart" :options="chartOptions" height="220" />
        </q-card>
      </div>
    </div>

    <!-- 🧾 Daily Report Dialog -->
    <q-dialog v-model="showDayDialog" persistent>
      <q-card style="min-width: 500px;">
        <q-card-section class="bg-primary text-white">
          <div class="text-h6">📅 Daily Report Details</div>
        </q-card-section>
        <q-card-section>
          <q-table :rows="dailyReportData" :columns="dailyColumns" flat dense bordered row-key="id" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Close" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Pie, Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from 'chart.js'
ChartJS.register(Title, Tooltip, Legend, BarElement, ArcElement, LineElement, CategoryScale, LinearScale, PointElement)

const timeRange = ref('today')
const showDayDialog = ref(false)

// 🧾 Daily Report Table
const dailyColumns = [
  { name: 'name', label: 'Product', field: 'name' },
  { name: 'qty', label: 'Qty Sold', field: 'qty' },
  { name: 'amount', label: 'Amount (₹)', field: 'amount' }
]
const dailyReportData = ref([
  { id: 1, name: 'Milk', qty: 20, amount: 1000 },
  { id: 2, name: 'Bread', qty: 15, amount: 450 },
  { id: 3, name: 'Rice', qty: 10, amount: 1200 }
])

// 📊 Summary Data by Range
const summaryData = {
  today: [
    { label: 'Today Sales', icon: 'payments', value: '₹6,500', color: 'positive' },
    { label: 'Today Credit', icon: 'credit_card', value: '₹1,200', color: 'warning' },
    { label: 'Orders Today', icon: 'shopping_cart', value: '22', color: 'info' },
    { label: 'Profit Today', icon: 'trending_up', value: '₹1,000', color: 'secondary' }
  ],
  week: [
    { label: 'Weekly Sales', icon: 'payments', value: '₹38,000', color: 'positive' },
    { label: 'Weekly Credit', icon: 'credit_card', value: '₹5,500', color: 'warning' },
    { label: 'Orders This Week', icon: 'shopping_cart', value: '132', color: 'info' },
    { label: 'Profit This Week', icon: 'trending_up', value: '₹6,200', color: 'secondary' }
  ],
  month: [
    { label: 'Monthly Sales', icon: 'payments', value: '₹1,20,000', color: 'positive' },
    { label: 'Monthly Credit', icon: 'credit_card', value: '₹12,000', color: 'warning' },
    { label: 'Total Orders', icon: 'shopping_cart', value: '510', color: 'info' },
    { label: 'Monthly Profit', icon: 'trending_up', value: '₹22,000', color: 'secondary' }
  ],
  year: [
    { label: 'Annual Sales', icon: 'payments', value: '₹14,00,000', color: 'positive' },
    { label: 'Yearly Credit', icon: 'credit_card', value: '₹1,45,000', color: 'warning' },
    { label: 'Orders This Year', icon: 'shopping_cart', value: '6250', color: 'info' },
    { label: 'Profit This Year', icon: 'trending_up', value: '₹2,45,000', color: 'secondary' }
  ]
}
const filteredSummaryCards = computed(() => summaryData[timeRange.value])

// 🔥 Top Products
const topProducts = ref([
  { name: 'Milk Packet', qty: 30, revenue: 1500 },
  { name: 'Rice 5kg', qty: 20, revenue: 2400 },
  { name: 'Bread', qty: 18, revenue: 540 },
  { name: 'Cold Drink', qty: 15, revenue: 750 }
])

// 📈 Charts
const salesChartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    { label: 'Sales (₹)', borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.2)', fill: true, data: [1000, 2500, 1500, 3000, 4000, 3500, 5000] }
  ]
}

const categoryChartData = {
  labels: ['Grocery', 'Dairy', 'Bakery', 'Snacks'],
  datasets: [
    { backgroundColor: ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'], data: [45, 25, 15, 15] }
  ]
}

const dailyProfitChart = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    { label: 'Profit (₹)', borderColor: '#16a34a', fill: true, backgroundColor: 'rgba(22,163,74,0.3)', data: [200, 500, 350, 800, 1000, 700, 900] }
  ]
}

const chartOptions = {
  responsive: true,
  plugins: { legend: { position: 'bottom' } },
  scales: { y: { beginAtZero: true } }
}
</script>
