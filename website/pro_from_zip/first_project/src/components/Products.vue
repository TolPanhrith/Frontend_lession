<template>
  <div class="container">
    <div class="card">

      <h2 style="color: black;">🛒 Product Manager</h2>

      <!-- FORM -->
      <div class="form">
        <input v-model="name" type="text" placeholder="Product Name" />
        <input v-model="qty" type="number" placeholder="Quantity" />
        <input v-model="price" type="number" placeholder="Price ($)" />

        <!-- ADD / UPDATE BUTTON -->
        <button v-if="!isEdit" class="btn-add" @click="addProduct">
          + Add Product
        </button>

        <button v-else class="btn-add" @click="updateProduct">
          ✏️ Update Product
        </button>
      </div>
    </div>

    <!-- TABLE -->
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>QTY</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(item, index) in products" :key="index">
            <td>{{ index + 1 }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.qty }}</td>
            <td>${{ item.price }}</td>

            <td>
              <button class="btn-edit" @click="editProduct(index)">
                Edit
              </button>

              <button class="btn-delete" @click="removeProduct(index)">
                Delete
              </button>
            </td>
          </tr>

          <tr v-if="products.length === 0">
            <td colspan="5" class="empty">No products added yet</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
// what is emit


// inputs
const name = ref("");
const qty = ref("");
const price = ref("");

// data
const products = ref([]);

// edit state
const isEdit = ref(false);
const editIndex = ref(null);

// ADD
const addProduct = () => {
  if (!name.value || !qty.value || !price.value) {
    alert("Please fill all fields");
    return;
  }

  products.value.push({
    name: name.value,
    qty: qty.value,
    price: price.value,
  });

  clearForm();
};

// DELETE
const removeProduct = (index) => {
  products.value.splice(index, 1);
};

// EDIT
const editProduct = (index) => {
  const item = products.value[index];

  name.value = item.name;
  qty.value = item.qty;
  price.value = item.price;

  isEdit.value = true;
  editIndex.value = index;
};

// UPDATE
const updateProduct = () => {
  products.value[editIndex.value] = {
    name: name.value,
    qty: qty.value,
    price: price.value,
  };

  clearForm();
  isEdit.value = false;
  editIndex.value = null;
};

// CLEAR FORM
const clearForm = () => {
  name.value = "";
  qty.value = "";
  price.value = "";
};
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 40px auto;
  font-family: Arial;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.form input {
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border-radius: 8px;
  border: 1px solid #ccc;
}

.btn-add {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 25px;
  background: orange;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.table-card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  background: orange;
  color: white;
  padding: 10px;
}

td {
  padding: 10px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

.btn-delete {
  background: red;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  margin-left: 5px;
  cursor: pointer;
}

.btn-edit {
  background: gray;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
}

.empty {
  text-align: center;
  color: gray;
  padding: 15px;
}
</style>