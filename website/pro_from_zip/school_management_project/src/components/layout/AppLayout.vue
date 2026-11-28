<script setup>
import { computed } from 'vue'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import BaseToast from '@/components/ui/BaseToast.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
const offsetClass = computed(() => (ui.sidebarCollapsed ? 'md:pl-16' : 'md:pl-60'))
</script>

<template>
  <div class="min-h-screen bg-background dark:bg-dark-background">
    <AppSidebar />
    <div :class="offsetClass" class="min-h-screen pb-16 transition-[padding] duration-150 md:pb-0">
      <AppHeader />
      <main class="page-shell">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </div>
    <BaseToast />
    <ConfirmDialog />
  </div>
</template>
