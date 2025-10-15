<script setup>
import Selector from "@/components/Selector/Selector.vue";
import { ref } from "vue";

// Model values for each example
const selected1 = ref(null);
const selected2 = ref(null);
const selected3 = ref(null);
const selected4 = ref(null);
const selected5 = ref(null);
const selected6 = ref(null);
const selected7 = ref(null);
const selected8 = ref(null);
const selected9 = ref(null);

// 1) Simple string options
const optionsStrings = ref([
  'Apple',
  'Banana',
  'Cherry'
]);

// 2) Objects with value/label only
const optionsObjects = ref([
  { label: 'Red', value: 'red' },
  { label: 'Green', value: 'green' },
  { label: 'Blue', value: 'blue' }
]);

// 3) Options with icon (Iconify names)
const optionsWithIcons = ref([
  { label: 'Document', value: 'doc', icon: 'fluent:document-24-regular' },
  { label: 'Image', value: 'img', icon: 'fluent:image-24-regular' },
  { label: 'Video', value: 'vid', icon: 'fluent:video-24-regular' }
]);

// 4) Options with subtext/description
const optionsWithSubtext = ref([
  { label: 'Basic', value: 'basic', subtext: 'Good for simple use-cases' },
  { label: 'Pro', value: 'pro', subtitle: 'Includes advanced features' },
  { label: 'Enterprise', value: 'ent', description: 'Best for large teams' }
]);

// 5) Options with image URL icons (e.g., avatars)
const optionsWithImageIcons = ref([
  { label: 'Alice', value: 'alice', icon: 'https://i.pravatar.cc/24?img=1' },
  { label: 'Bob', value: 'bob', icon: 'https://i.pravatar.cc/24?img=2' },
  { label: 'Charlie', value: 'charlie', icon: 'https://i.pravatar.cc/24?img=3' }
]);

// 6) Mixed: strings and objects, with and without subtext/icons
const optionsMixed = ref([
  'Plain string',
  { value: 1, label: 'With value only' },
  { value: 2, label: 'With icon', icon: 'fluent:star-20-filled' },
  { value: 3, label: 'With subtext', subtext: 'Extra info shown below' }
]);

// 7) Options demonstrating appended (text/icon/image)
const optionsWithAppended = ref([
  { label: 'Repository', value: 'repo', icon: 'fluent:box-20-regular', appended: 'v1.2.3' },
  { label: 'User', value: 'user', icon: 'fluent:person-20-regular', appendedImage: 'https://i.pravatar.cc/24?img=5' },
  { label: 'Alerts', value: 'alerts', icon: 'fluent:warning-20-regular', appendedIcon: 'fluent:arrow-trending-16-regular' }
]);

// 8) Explicit appendedText and appendedAvatar
const optionsWithExplicitAppended = ref([
  { label: 'Release', value: 'release', icon: 'fluent:tag-20-regular', subtext: 'Stable channel', appendedText: 'stable' },
  { label: 'Maintainer', value: 'maint', icon: 'fluent:person-star-20-regular', subtext: 'Project lead', appendedAvatar: 'https://i.pravatar.cc/24?img=12' },
  { label: 'Build', value: 'build', icon: 'fluent:wrench-20-regular', subtext: 'CI pipeline', appendedIcon: 'fluent:arrow-clockwise-20-regular' }
]);

// 9) Complex: icon + subtext + appended (mixed types)
const optionsComplex = ref([
  { value: 'alpha', label: 'Alpha', icon: 'fluent:beaker-20-regular', subtext: 'Experimental', appended: 'v0.9' },
  { value: 'beta', label: 'Beta', icon: 'fluent:beaker-20-filled', subtext: 'Public preview', appendedIcon: 'fluent:warning-16-regular' },
  { value: 'stable', label: 'Stable', icon: 'fluent:shield-checkmark-20-filled', subtext: 'Recommended', appendedText: 'LTS' }
]);
</script>

<template>
  <div class="container m-2 flex flex-wrap gap-3">
    <!-- 1) Strings -->
    <div class="w-[16rem]">
      <Selector id="selector-strings" label="Fruits (strings)" v-model="selected1" :options="optionsStrings" />
    </div>

    <!-- 2) Objects (label/value) -->
    <div class="w-[16rem]">
      <Selector id="selector-objects" label="Colors (objects)" variant="danger" v-model="selected2" :options="optionsObjects" />
    </div>

    <!-- 3) With icons (Iconify) -->
    <div class="w-[16rem]">
      <Selector id="selector-icons" label="Files (icons)" variant="info" v-model="selected3" :options="optionsWithIcons" />
    </div>

    <!-- 4) With subtext/description -->
    <div class="w-[16rem]">
      <Selector id="selector-subtext" label="Plans (subtext)" variant="warning" v-model="selected4" :options="optionsWithSubtext" />
    </div>

    <!-- 5) With image URL icons -->
    <div class="w-[16rem]">
      <Selector id="selector-images" label="People (image icons)" variant="important" v-model="selected5" :options="optionsWithImageIcons" />
    </div>

    <!-- 6) Mixed types -->
    <div class="w-[16rem]">
      <Selector id="selector-mixed" label="Mixed options" variant="secondary" v-model="selected6" :options="optionsMixed" />
    </div>

    <!-- 7) With appended (icon/image/text) -->
    <div class="w-[16rem]">
      <Selector id="selector-appended" label="With appended" variant="primary" v-model="selected7" :options="optionsWithAppended" />
    </div>

    <!-- 8) Explicit appendedText/appendedAvatar -->
    <div class="w-[16rem]">
      <Selector id="selector-appended-explicit" label="With appended (explicit)" variant="success" v-model="selected8" :options="optionsWithExplicitAppended" />
    </div>

    <!-- 9) Complex combo -->
    <div class="w-[16rem]">
      <Selector id="selector-complex" label="Complex options" variant="info" v-model="selected9" :options="optionsComplex" />
    </div>
  </div>
</template>

<style scoped>

</style>