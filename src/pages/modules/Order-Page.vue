<template>
  <q-page class="q-pa-md">

    <!-- 🔹 Order Summary Cards -->
    <div class="row q-col-gutter-md q-mb-md">
      <div v-for="card in summaryCards" :key="card.label" class="col">
        <q-card
          flat
          bordered
          class="q-pa-md cursor-pointer text-white"
          :class="card.color"
          style="border-radius: 10px;"
          @click="selectStatus(card.status)"
        >
          <div class="text-h6">{{ card.label }}</div>
          <div class="text-subtitle1 text-bold">{{ card.count }} orders</div>
        </q-card>
      </div>
    </div>

    <!-- 🔍 Filters -->
    <div class="row q-gutter-sm items-center q-mb-md">
      <q-input filled v-model="search" placeholder="Search Order / Customer..." class="col-4" />
      <q-select filled v-model="statusFilter" :options="statusOptions" label="Filter by Status" class="col-3" />
      <q-btn color="primary" label="New Order" icon="add_circle" @click="addOrder" />
    </div>

    <!-- 📦 Orders Table -->
    <q-table
      title="Orders List"
      :rows="filteredOrders"
      :columns="columns"
      row-key="id"
      flat
      bordered
      dense
    >
      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-badge :color="getStatusColor(props.row.status)" class="q-pa-sm">
            {{ props.row.status }}
          </q-badge>
        </q-td>
      </template>

      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <q-btn size="sm" flat color="primary" icon="visibility" @click="viewOrder(props.row)" />
          <q-btn size="sm" flat color="positive" icon="check_circle" @click="updateStatus(props.row, 'Completed')" />
          <q-btn size="sm" flat color="negative" icon="cancel" @click="updateStatus(props.row, 'Cancelled')" />
        </q-td>
      </template>
    </q-table>

    <!-- 📄 Order Details Dialog -->
    <q-dialog v-model="showDialog" persistent>
      <q-card style="min-width: 400px;">
        <q-card-section class="bg-primary text-white">
          <div class="text-h6">Order #{{ selectedOrder?.id }}</div>
        </q-card-section>

        <q-card-section>
          <div><strong>Customer:</strong> {{ selectedOrder?.customer }}</div>
          <div><strong>Phone:</strong> {{ selectedOrder?.phone }}</div>
          <div><strong>Status:</strong> {{ selectedOrder?.status }}</div>
          <div class="q-mt-sm"><strong>Items:</strong></div>
          <ul>
            <li v-for="item in selectedOrder?.items" :key="item.name">
              {{ item.name }} — Qty: {{ item.qty }} — ₹{{ item.price * item.qty }}
            </li>
          </ul>
          <div class="q-mt-sm"><strong>Total:</strong> ₹{{ selectedOrder?.total }}</div>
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
import { useQuasar } from 'quasar'

const $q = useQuasar()

// 🧾 Dummy Orders
const orders = ref([
  {
    id: 101,
    customer: 'Ravi Kumar',
    phone: '9876543210',
    status: 'Pending',
    items: [
      { name: 'Milk', qty: 2, price: 50 },
      { name: 'Bread', qty: 1, price: 30 }
    ],
    total: 130,
    date: '2025-11-02'
  },
  {
    id: 102,
    customer: 'Amit Sharma',
    phone: '9988776655',
    status: 'Processing',
    items: [{ name: 'Rice', qty: 1, price: 100 }],
    total: 100,
    date: '2025-11-01'
  },
  {
    id: 103,
    customer: 'Sita Devi',
    phone: '9998877665',
    status: 'Completed',
    items: [{ name: 'Eggs (Pack of 6)', qty: 1, price: 60 }],
    total: 60,
    date: '2025-10-31'
  }
])

// 📊 Table Columns
const columns = [
  { name: 'id', label: 'Order ID', field: 'id', align: 'left' },
  { name: 'customer', label: 'Customer', field: 'customer' },
  { name: 'phone', label: 'Phone', field: 'phone' },
  { name: 'date', label: 'Date', field: 'date' },
  { name: 'total', label: 'Total (₹)', field: 'total' },
  { name: 'status', label: 'Status', field: 'status' },
  { name: 'actions', label: 'Actions', field: 'actions' }
]

// 🧠 Filters & Computed
const search = ref('')
const statusFilter = ref('All')
const statusOptions = ['All', 'Pending', 'Processing', 'Completed', 'Cancelled']

const filteredOrders = computed(() => {
  return orders.value.filter(o => {
    const matchSearch = o.customer.toLowerCase().includes(search.value.toLowerCase()) ||
      o.phone.includes(search.value)
    const matchStatus = statusFilter.value === 'All' || o.status === statusFilter.value
    return matchSearch && matchStatus
  })
})

// 🧩 Summary Cards
const summaryCards = ref([
  { label: 'Pending Orders', color: 'bg-warning text-dark', count: 1, status: 'Pending' },
  { label: 'Processing', color: 'bg-info text-white', count: 1, status: 'Processing' },
  { label: 'Completed', color: 'bg-positive text-white', count: 1, status: 'Completed' },
  { label: 'All Orders', color: 'bg-grey-8 text-white', count: 3, status: 'All' }
])

// 🧾 Helpers
const showDialog = ref(false)
const selectedOrder = ref(null)

const getStatusColor = (status) => {
  if (status === 'Pending') return 'warning'
  if (status === 'Processing') return 'info'
  if (status === 'Completed') return 'positive'
  if (status === 'Cancelled') return 'negative'
  return 'grey'
}

// ⚙️ Actions
const addOrder = () => {
  $q.notify({ type: 'info', message: 'Redirect to New Order Page...' })
}

const viewOrder = (order) => {
  selectedOrder.value = order
  showDialog.value = true
}

const updateStatus = (order, newStatus) => {
  order.status = newStatus
  $q.notify({ type: 'positive', message: `Order #${order.id} marked as ${newStatus}` })
}

const selectStatus = (status) => {
  statusFilter.value = status
}
</script>
