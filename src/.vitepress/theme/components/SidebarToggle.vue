<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useSidebar } from 'vitepress/theme'

const STORAGE_KEY = 'hogent-devdocs-sidebar-collapsed'
const DESKTOP_MIN_WIDTH = 960

const { hasSidebar } = useSidebar()
const isCollapsed = ref<boolean>(false)

const buttonLabel = computed<string>(() => {
  return isCollapsed.value ? 'Zijbalk uitklappen' : 'Zijbalk inklappen'
})

const buttonTooltip = computed<string>(() => {
  return `${buttonLabel.value} (Ctrl+\\)`
})

const applyCollapsedClass = (collapsed: boolean): void => {
  if (typeof document === 'undefined') {
    return
  }

  document.documentElement.classList.toggle('sidebar-collapsed', collapsed)
}

const persistCollapsedState = (collapsed: boolean): void => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, collapsed ? 'true' : 'false')
  } catch {
    // Negeer opslagfouten in private browsing of geblokkeerde storage
  }
}

const toggleSidebar = (): void => {
  isCollapsed.value = !isCollapsed.value
  applyCollapsedClass(isCollapsed.value)
  persistCollapsedState(isCollapsed.value)
}

const handleKeydown = (event: KeyboardEvent): void => {
  if (!hasSidebar.value || typeof window === 'undefined') {
    return
  }

  if (window.innerWidth < DESKTOP_MIN_WIDTH) {
    return
  }

  const isShortcutPressed =
    (event.ctrlKey || event.metaKey) &&
    !event.altKey &&
    !event.shiftKey &&
    (event.key === '\\' || event.code === 'Backslash')

  if (!isShortcutPressed) {
    return
  }

  event.preventDefault()
  toggleSidebar()
}

onMounted(() => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const savedState = window.localStorage.getItem(STORAGE_KEY)
    isCollapsed.value = savedState === 'true'
  } catch {
    isCollapsed.value = false
  }

  applyCollapsedClass(isCollapsed.value)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  if (typeof window === 'undefined') {
    return
  }

  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <button
    v-if="hasSidebar"
    type="button"
    class="sidebar-toggle-btn"
    :class="{ 'is-collapsed': isCollapsed }"
    :aria-label="buttonLabel"
    :aria-expanded="!isCollapsed"
    :title="buttonTooltip"
    @click="toggleSidebar"
  >
    <svg
      class="sidebar-toggle-icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="9" y1="4" x2="9" y2="20" />
      <polyline v-if="!isCollapsed" points="16 9 13 12 16 15" />
      <polyline v-else points="13 9 16 12 13 15" />
    </svg>
  </button>
</template>

<style scoped>
.sidebar-toggle-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-right: 0.75rem;
  padding: 0;
  color: var(--vp-c-text-2);
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.45rem;
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}

.sidebar-toggle-btn:hover {
  color: var(--vp-c-text-1);
  border-color: var(--hogent-magenta);
  background-color: var(--vp-c-bg);
}

.sidebar-toggle-btn.is-collapsed {
  color: var(--hogent-paper);
  background-color: var(--hogent-ink);
  border-color: var(--hogent-ink);
}

.sidebar-toggle-btn.is-collapsed:hover {
  background-color: var(--hogent-magenta);
  border-color: var(--hogent-magenta);
  color: #ffffff;
}

.sidebar-toggle-icon {
  display: block;
}

@media (min-width: 960px) {
  .sidebar-toggle-btn {
    display: inline-flex;
  }
}
</style>
