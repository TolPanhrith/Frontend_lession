<template>
  <div class="min-h-screen bg-gray-100 p-6">

    <!-- card -->
    <div class="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">

      <div class="md:flex">

        <!-- image -->
        <div class="md:w-1/3">
          <img
            :src="user.image"
            :alt="user.name"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- content -->
        <div class="md:w-2/3 p-6">

          <h1 class="text-4xl font-bold text-gray-800">
            {{ user.name }}
          </h1>

          <p class="text-blue-600 text-xl mt-2 font-semibold">
            {{ user.role }}
          </p>

          <!-- info -->
          <div class="mt-6 space-y-3">

            <div>
              <span class="font-bold">Email:</span>
              <span class="text-gray-600 ms-2">
                {{ user.email }}
              </span>
            </div>

            <div>
              <span class="font-bold">Phone:</span>
              <span class="text-gray-600 ms-2">
                {{ user.phone }}
              </span>
            </div>

            <div>
              <span class="font-bold">Location:</span>
              <span class="text-gray-600 ms-2">
                {{ user.location }}
              </span>
            </div>

            <div>
              <span class="font-bold">Experience:</span>
              <span class="text-gray-600 ms-2">
                {{ user.experience }}
              </span>
            </div>

          </div>

          <!-- skills -->
          <div class="mt-5">
            <h2 class="font-bold text-lg mb-2">
              Skills
            </h2>

            <div class="flex flex-wrap gap-2">
              <span
                v-for="(skill, index) in user.skills"
                :key="index"
                class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {{ skill }}
              </span>
            </div>
          </div>

          <!-- about -->
          <div class="mt-5">
            <h2 class="font-bold text-lg mb-2">
              About
            </h2>

            <p class="text-gray-600 leading-7">
              {{ user.about }}
            </p>
          </div>

          <!-- contact form -->
          <div class="mt-8">

            <h2 class="text-2xl font-bold mb-4">
              Contact {{ user.name }}
            </h2>

            <form @submit.prevent="sendMessage" class="space-y-4">

              <input
                type="text"
                v-model="form.name"
                placeholder="Your Name"
                class="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                v-model="form.email"
                placeholder="Your Email"
                class="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="5"
                v-model="form.message"
                placeholder="Write your message..."
                class="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                type="submit"
                class="bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-900"
              >
                Send Message
              </button>

            </form>

            <!-- success -->
            <p
              v-if="successMessage"
              class="text-green-600 mt-4 font-semibold"
            >
              {{ successMessage }}
            </p>

          </div>

          <!-- back -->
          <div class="mt-8">
            <RouterLink
              to="/"
              class="bg-gray-700 text-white px-5 py-2 rounded hover:bg-gray-900"
            >
              Back
            </RouterLink>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const users = [
  {
    id: 1,
    name: "Tol Panharith",
    role: "Frontend Developer",
    email: "panharith@example.com",
    phone: "+855 12 345 678",
    location: "Phnom Penh, Cambodia",
    experience: "2 Years",
    skills: ["Vue JS", "Tailwind CSS", "JavaScript"],
    about:
      "Passionate frontend developer who loves building responsive and modern websites.",
    image:
      "https://i1-c.pinimg.com/736x/4e/b3/99/4eb399d911b0c60eaa28a3188e12e573.jpg",
  },

  {
    id: 2,
    name: "William",
    role: "UX/UI Designer",
    email: "william@example.com",
    phone: "+855 98 765 432",
    location: "Siem Reap, Cambodia",
    experience: "3 Years",
    skills: ["Figma", "UI Design", "UX Research"],
    about:
      "Creative UX/UI designer focused on beautiful and user-friendly interfaces.",
    image:
      "https://i1-c.pinimg.com/736x/5b/da/f5/5bdaf59776da87667b3993302c69653c.jpg",
  },

  {
    id: 3,
    name: "Rith",
    role: "Backend Developer",
    email: "rith@example.com",
    phone: "+855 77 888 999",
    location: "Battambang, Cambodia",
    experience: "4 Years",
    skills: ["Node JS", "MongoDB", "Express"],
    about:
      "Backend developer with experience in API and database systems.",
    image:
      "https://i1-c.pinimg.com/736x/5b/da/f5/5bdaf59776da87667b3993302c69653c.jpg",
  },
]

const user = users.find(u => u.id == route.params.id)

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const successMessage = ref('')

const sendMessage = () => {
  successMessage.value = `Message sent successfully to ${user.name}!`

  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<style scoped>
</style>