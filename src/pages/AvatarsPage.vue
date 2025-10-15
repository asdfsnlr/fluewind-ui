<script setup>
import Avatar from "@/components/Avatar/Avatar.vue";
</script>

<template>
  <Avatar label="Sebastian Langer" size="xl" hover />
  <Avatar label="Ricardo Gonzalez" size="lg" color="bg-red-400" />
  <Avatar label="Lucas Solis" size="md" color="bg-pink-400" />
  <Avatar label="Diego Osorio" size="sm" color="bg-green-400" />
  <Avatar label="Fernando Diaz" size="xs" color="bg-gray-400" />
  <Avatar image="https://randomuser.me/api/portraits/men/44.jpg" size="xs" />
  <Avatar image="https://randomuser.me/api/portraits/men/22.jpg" size="lg" />
  <Avatar image="https://randomuser.me/api/portraits/women/10.jpg" size="sm" />
  <Avatar image="https://randomuser.me/api/portraits/women/55.jpg" size="xl" />
  <div class="flex justify-between items-center gap-5">
    <Avatar stack :stack-limit="5" :avatars="[
          { label: '', src: 'https://randomuser.me/api/portraits/men/91.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/women/62.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/men/78.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/women/56.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/men/42.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/women/13.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/men/90.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/women/76.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/men/99.jpg' }
        ]" />
    <Avatar stack :stack-limit="4" :avatars="[
          { label: '', src: 'https://randomuser.me/api/portraits/women/98.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/men/23.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/women/42.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/men/34.jpg' },
          { label: '', src: 'https://randomuser.me/api/portraits/women/55.jpg' },
        ]" />
  </div>
</template>

<style scoped>

</style>