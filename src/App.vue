<template>
  <MotionConfig reduced-motion="user">
    <!-- "layout-root" keeps the sliding pill in place when the page behind it scrolls -->
    <motion.aside layout-root class="fixed inset-y-0 left-0 z-10 hidden w-58 overflow-y-auto border-r bg-card wide:block">
      <MainNav :menus="menus" />
    </motion.aside>
    <main class="pb-(--tabbar) wide:ml-58 wide:pb-0">
      <RouterView v-slot="{ Component }">
        <Transition mode="out-in" :css="false" @enter="fadeIn" @leave="fadeOut">
          <!-- Keeps the search, filter and position of the map while reading about an area -->
          <KeepAlive include="ConservationArea">
            <component :is="Component" :key="$route.path" />
          </KeepAlive>
        </Transition>
      </RouterView>
    </main>
    <TabBar :menus="menus" />
  </MotionConfig>
</template>

<script setup>
import { animate, motion, MotionConfig } from 'motion-v'
import MainNav from '@/components/MainNav.vue'
import TabBar from '@/components/TabBar.vue'
import menus from '@/services/menu'
import { leave, shouldAnimate } from '@/utils/motion'

function fade (page, opacity, options, done) {
  if (shouldAnimate()) {
    animate(page, { opacity }, options).then(done)
  } else {
    page.style.opacity = ''
    done()
  }
}

const fadeIn = (page, done) => fade(page, [0, 1], { duration: 0.2, ease: 'easeOut' }, done)
const fadeOut = (page, done) => fade(page, 0, leave, done)
</script>
