<script setup lang="ts">
definePageMeta({
  middleware: (to) => navigateTo(
    { path: '/services/personal-games', query: to.query, hash: to.hash },
    { redirectCode: 301 },
  ),
})
</script>

<template>
  <div />
</template>
