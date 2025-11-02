<template>
  <q-page class="q-pa-md">

    <!-- 🔹 Summary Cards (Same size and spacing as Inventory) -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col">
        <q-card class="bg-negative text-white q-pa-md">
          <div class="text-h6">Overdue Credits</div>
          <div class="text-subtitle1">{{ overdue.length }} customers</div>
        </q-card>
      </div>

      <div class="col">
        <q-card class="bg-warning text-dark q-pa-md">
          <div class="text-h6">Due Soon</div>
          <div class="text-subtitle1">{{ dueSoon.length }} customers</div>
        </q-card>
      </div>

      <div class="col">
        <q-card class="bg-positive text-white q-pa-md">
          <div class="text-h6">Fully Paid</div>
          <div class="text-subtitle1">{{ paid.length }} customers</div>
        </q-card>
      </div>

      <div class="col">
        <q-card class="bg-info text-white q-pa-md">
          <div class="text-h6">Total Credits</div>
          <div class="text-subtitle1">{{ credits.length }}</div>
        </q-card>
      </div>
    </div>

    <!-- Filters -->
    <div class="row q-gutter-sm items-center q-mb-md">
      <q-input filled v-model="search" placeholder="Search customer..." class="col-4" />
      <q-select filled v-model="statusFilter" :options="statusOptions" label="Status" class="col-3" />
      <q-btn color="primary" icon="add_circle" label="Add Credit" @click="addCredit" />
    </div>

    <!-- Credit Table -->
    <q-table
      title="Customer Credit List"
      :rows="filteredCredits"
      :columns="columns"
      row-key="id"
      flat
      bordered
      separator="horizontal"
    >
      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-badge color="negative" v-if="props.row.status === 'Overdue'">Overdue</q-badge>
          <q-badge color="warning" v-else-if="props.row.status === 'Due Soon'">Due Soon</q-badge>
          <q-badge color="positive" v-else>Paid</q-badge>
        </q-td>
      </template>
    </q-table>

  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'


const $q = useQuasar()

// 🧾 Sample Credit Data
const credits = ref([
  { id: 1, customer: 'Ravi Kumar', phone: '9876543210', total_amount: 2000, paid_amount: 800, due_date: '2025-11-05', status: 'Overdue' },
  { id: 2, customer: 'Sita Devi', phone: '9998877665', total_amount: 1000, paid_amount: 400, due_date: '2025-11-09', status: 'Due Soon' },
  { id: 3, customer: 'Amit Sharma', phone: '9988776655', total_amount: 1500, paid_amount: 1500, due_date: '2025-12-01', status: 'Paid' }
])

// 📊 Columns
const columns = [
  { name: 'customer', label: 'Customer Name', field: 'customer', align: 'left', sortable: true },
  { name: 'phone', label: 'Phone', field: 'phone', sortable: true },
  { name: 'total_amount', label: 'Total', field: 'total_amount', sortable: true },
  { name: 'paid_amount', label: 'Paid', field: 'paid_amount', sortable: true },
  { name: 'due_date', label: 'Due Date', field: 'due_date', sortable: true },
  { name: 'status', label: 'Status', field: 'status' }
]

// 🧠 Filters
const search = ref('')
const statusFilter = ref('All')
const statusOptions = ['All', 'Overdue', 'Due Soon', 'Paid']

// 🧮 Computed Summary
const overdue = computed(() => credits.value.filter(c => c.status === 'Overdue'))
const dueSoon = computed(() => credits.value.filter(c => c.status === 'Due Soon'))
const paid = computed(() => credits.value.filter(c => c.status === 'Paid'))

// 🔍 Filtered Data
const filteredCredits = computed(() => {
  return credits.value.filter(c => {
    const matchName = c.customer.toLowerCase().includes(search.value.toLowerCase())
    const matchStatus = statusFilter.value === 'All' || c.status === statusFilter.value
    return matchName && matchStatus
  })
})

// ⚙️ Actions
const addCredit = () => {
  $q.notify({ type: 'info', message: 'Redirect to Add Credit Page...' })
}
</script>
