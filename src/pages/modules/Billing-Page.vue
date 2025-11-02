<template>
  <q-page class="q-pa-md">

    <!-- 🧾 Billing Header -->
    <div class="text-h5 q-mb-md text-bold">🛒 Billing System</div>

    <!-- Customer Details -->
    <q-card flat bordered class="q-pa-md q-mb-md">
      <div class="row q-col-gutter-md">
        <div class="col-4">
          <q-input filled v-model="customer.name" label="Customer Name" />
        </div>
        <div class="col-4">
          <q-input filled v-model="customer.phone" label="Phone Number" />
        </div>
        <div class="col-4">
          <q-select
            filled
            v-model="customer.paymentType"
            :options="['Cash', 'Card', 'UPI', 'Credit']"
            label="Payment Type"
          />
        </div>
      </div>
    </q-card>

    <!-- Product Entry -->
    <q-card flat bordered class="q-pa-md q-mb-md">
      <div class="row q-col-gutter-sm items-center">
        <div class="col-4">
          <q-input
            filled
            v-model="productInput"
            label="Product Name / Barcode"
            @keyup.enter="addProduct"
          />
        </div>
        <div class="col-2">
          <q-input filled v-model.number="productQty" type="number" label="Qty" />
        </div>
        <div class="col-2">
          <q-btn color="primary" label="Add Item" icon="add_circle" @click="addProduct" />
        </div>
      </div>
    </q-card>

    <!-- Bill Table -->
    <q-table
      title="Billing Items"
      :rows="billItems"
      :columns="columns"
      row-key="id"
      flat
      bordered
      dense
      class="q-mb-md"
    >
      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <q-btn dense flat color="negative" icon="delete" @click="removeItem(props.row)" />
        </q-td>
      </template>
    </q-table>

    <!-- Totals Section -->
    <q-card flat bordered class="q-pa-md q-mt-md">
      <div class="row justify-end text-right">
        <div class="col-4">
          <div class="text-subtitle1">Subtotal: ₹{{ subtotal }}</div>
          <div class="text-subtitle1">Discount ({{ discount }}%): ₹{{ discountAmount }}</div>
          <div class="text-subtitle1">GST ({{ gst }}%): ₹{{ gstAmount }}</div>
          <div class="text-h6 q-mt-sm text-bold">Grand Total: ₹{{ grandTotal }}</div>
        </div>
      </div>
    </q-card>

    <!-- Action Buttons -->
    <div class="row justify-end q-mt-md q-gutter-sm">
      <q-btn color="primary" label="Save Bill" icon="save" @click="saveBill" />
      <q-btn color="positive" label="Print Bill" icon="print" @click="printBill" />
      <q-btn color="secondary" label="Clear" icon="clear" @click="clearBill" />
    </div>

  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// 🧍 Customer Info
const customer = ref({
  name: '',
  phone: '',
  paymentType: 'Cash'
})

// 📦 Billing Data
const billItems = ref([])
const productInput = ref('')
const productQty = ref(1)

// Dummy Product Database
const products = [
  { id: 1, name: 'Milk', price: 50 },
  { id: 2, name: 'Bread', price: 30 },
  { id: 3, name: 'Rice', price: 100 },
  { id: 4, name: 'Eggs (Pack of 6)', price: 60 }
]

// 🧮 Columns
const columns = [
  { name: 'name', label: 'Product', field: 'name' },
  { name: 'price', label: 'Price', field: 'price' },
  { name: 'qty', label: 'Qty', field: 'qty' },
  { name: 'total', label: 'Total', field: row => row.price * row.qty },
  { name: 'actions', label: 'Actions', field: 'actions' }
]

// 💡 Totals
const discount = ref(5)
const gst = ref(12)

const subtotal = computed(() => billItems.value.reduce((a, b) => a + b.price * b.qty, 0))
const discountAmount = computed(() => (subtotal.value * discount.value) / 100)
const gstAmount = computed(() => ((subtotal.value - discountAmount.value) * gst.value) / 100)
const grandTotal = computed(() => subtotal.value - discountAmount.value + gstAmount.value)

// ➕ Add Product
const addProduct = () => {
  const product = products.find(p => p.name.toLowerCase() === productInput.value.toLowerCase())
  if (!product) {
    $q.notify({ type: 'negative', message: 'Product not found!' })
    return
  }
  billItems.value.push({ ...product, qty: productQty.value })
  productInput.value = ''
  productQty.value = 1
}

// 🗑 Remove Product
const removeItem = (item) => {
  billItems.value = billItems.value.filter(p => p.id !== item.id)
}

// 💾 Save Bill
const saveBill = () => {
  if (customer.value.paymentType === 'Credit') {
    $q.notify({ type: 'warning', message: 'Added to Credit Module!' })
  } else {
    $q.notify({ type: 'positive', message: 'Bill Saved Successfully!' })
  }
  clearBill()
}

// 🧾 Print Bill
const printBill = () => {
  window.print()
}

// 🧹 Clear Bill
const clearBill = () => {
  billItems.value = []
  customer.value = { name: '', phone: '', paymentType: 'Cash' }
}
</script>
