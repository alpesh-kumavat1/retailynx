<template>
  <q-page class="q-pa-md">
    <!-- 🔹 Alerts / Summary -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col">
        <q-card class="bg-negative text-white q-pa-md">
          <div class="text-h6">Low Stock</div>
          <div class="text-subtitle1">{{ lowStock.length }} items</div>
        </q-card>
      </div>
      <div class="col">
        <q-card class="bg-warning text-dark q-pa-md">
          <div class="text-h6">Expiring Soon</div>
          <div class="text-subtitle1">{{ expiringSoon.length }} items</div>
        </q-card>
      </div>
      <div class="col">
        <q-card class="bg-positive text-white q-pa-md">
          <div class="text-h6">Total Products</div>
          <div class="text-subtitle1">{{ totalProducts }} items</div>
        </q-card>
      </div>
    </div>

    <!-- 🔹 Toolbar -->
    <div class="row q-gutter-sm items-center q-mb-md">
      <q-input filled v-model="search" placeholder="🔍 Search product..." class="col-4" />
      <q-select filled v-model="categoryFilter" :options="categories" label="Category" class="col-3" />
      <q-btn color="primary" label="Add Product" icon="add_circle" @click="showAddDialog = true" />
    </div>

    <!-- 🔹 Inventory Table -->
    <q-table
      title="Inventory List"
      :rows="filteredInventory"
      :columns="columns"
      row-key="id"
      flat
      bordered
      separator="horizontal"
    >
      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-badge color="negative" v-if="props.row.quantity <= 5">Low Stock</q-badge>
          <q-badge color="warning" v-else-if="isExpiringSoon(props.row.expiry_date)">Expiring Soon</q-badge>
          <q-badge color="positive" v-else>OK</q-badge>
        </q-td>
      </template>
    </q-table>

    <!-- 🔹 Add Product Dialog -->
    <q-dialog v-model="showAddDialog">
      <q-card style="min-width: 400px; border-radius: 12px;">
        <!-- Header -->
        <q-card-section class="row items-center justify-between bg-primary text-white">
          <div class="text-h6">Add Product</div>
          <q-btn flat round dense icon="close" @click="showAddDialog = false" />
        </q-card-section>

        <!-- Form Section -->
        <q-card-section>
          <q-form @submit="saveProduct" @reset="clearForm" class="q-gutter-md">
            <q-input
              v-model="product.name"
              label="Product Name"
              outlined
              dense
              :rules="[val => !!val || 'Required']"
            />
            <q-select
              v-model="product.category"
              :options="categories.filter(c => c !== 'All')"
              label="Category"
              outlined
              dense
              :rules="[val => !!val || 'Select category']"
            />

            <div class="row q-col-gutter-sm">
              <div class="col">
                <q-input
                  v-model.number="product.price"
                  label="Price"
                  type="number"
                  outlined
                  dense
                  :rules="[val => val > 0 || 'Invalid price']"
                />
              </div>
              <div class="col">
                <q-input
                  v-model.number="product.quantity"
                  label="Quantity"
                  type="number"
                  outlined
                  dense
                  :rules="[val => val >= 0 || 'Invalid quantity']"
                />
              </div>
            </div>

            <q-input
              v-model="product.expiry_date"
              label="Expiry Date"
              type="date"
              outlined
              dense
            />

            <div class="row q-col-gutter-sm items-center">
              <div class="col-8">
                <q-input
                  v-model="product.barcode"
                  label="Barcode"
                  outlined
                  dense
                  placeholder="Scan or type barcode"
                  @keyup.enter="onBarcodeScanned"
                />
              </div>
              <div class="col-4">
                <q-btn
                  color="primary"
                  label="Scan"
                  icon="qr_code_scanner"
                  @click="startCameraScan"
                  class="full-width"
                />
              </div>
            </div>

            <div class="row justify-center q-gutter-sm q-mt-md">
              <q-btn label="Save" color="positive" type="submit" />
              <q-btn label="Clear" color="secondary" type="reset" flat />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useQuasar } from 'quasar'
import dayjs from 'dayjs'

const $q = useQuasar()
const showAddDialog = ref(false)

// 🧾 Inventory Data
const inventory = ref([
  { id: 1, name: 'Milk Packet', category: 'Dairy', quantity: 4, price: 50, expiry_date: '2025-11-05' },
  { id: 2, name: 'Bread', category: 'Bakery', quantity: 15, price: 30, expiry_date: '2025-12-10' },
  { id: 3, name: 'Rice', category: 'Grocery', quantity: 40, price: 350, expiry_date: '2026-05-20' }
])

// 🆕 New Product Object
const product = ref({
  name: '', category: '', price: null, quantity: null, barcode: '', expiry_date: ''
})

// 📦 Categories
const categories = ['All', 'Grocery', 'Dairy', 'Bakery', 'Electronics', 'Clothing']

// 📋 Table Columns
const columns = [
  { name: 'name', label: 'Product Name', field: 'name', align: 'left', sortable: true },
  { name: 'category', label: 'Category', field: 'category', sortable: true },
  { name: 'price', label: 'Price (₹)', field: 'price', sortable: true },
  { name: 'quantity', label: 'Qty', field: 'quantity', sortable: true },
  { name: 'expiry_date', label: 'Expiry Date', field: 'expiry_date', sortable: true },
  { name: 'status', label: 'Status', field: 'status' }
]

// 🔎 Filters
const search = ref('')
const categoryFilter = ref('All')

// ⚙️ Computed Helpers
const isExpiringSoon = (date) => {
  const today = dayjs()
  const expiry = dayjs(date)
  return expiry.diff(today, 'day') <= 7
}

// 🔥 Dynamic Values
const lowStock = computed(() => inventory.value.filter(i => i.quantity <= 5))
const expiringSoon = computed(() => inventory.value.filter(i => isExpiringSoon(i.expiry_date)))
const totalProducts = computed(() => inventory.value.length)

const filteredInventory = computed(() => {
  return inventory.value.filter(item => {
    const matchName = item.name.toLowerCase().includes(search.value.toLowerCase())
    const matchCategory = categoryFilter.value === 'All' || item.category === categoryFilter.value
    return matchName && matchCategory
  })
})

// 💾 Save Product
const saveProduct = () => {
  const newProduct = { ...product.value, id: Date.now() }
  inventory.value.push(newProduct)
  $q.notify({ type: 'positive', message: '✅ Product added successfully!' })
  clearForm()
  showAddDialog.value = false
}

// 🧹 Reset Form
const clearForm = () => {
  product.value = { name: '', category: '', price: null, quantity: null, barcode: '', expiry_date: '' }
}

// 📷 Barcode Events
const onBarcodeScanned = () => {
  $q.notify({ message: `Barcode scanned: ${product.value.barcode}`, color: 'info' })
}

const startCameraScan = () => {
  $q.notify({ message: '📸 Camera scan feature coming soon!', color: 'grey' })
}

// 🧠 Auto-clear when dialog closes
watch(showAddDialog, (val) => {
  if (!val) clearForm()
})
</script>

<style scoped>
.q-dialog__backdrop {
  backdrop-filter: blur(3px);
}
</style>
