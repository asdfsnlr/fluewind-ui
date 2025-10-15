<script setup>
import CheckBox from "@/components/CheckBox/CheckBox.vue";
import {ref} from "vue";
const switchValue = ref(false);
const checkboxValue = ref(false);
</script>

<template>
  <!-- Checkboxes -->
  <CheckBox id="chk1" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk2" variant="secondary" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk3" variant="warning" size="sm" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk4" variant="danger" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk5" variant="success" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk6" variant="info" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk7" variant="important" label="prueba checkbox" v-model="checkboxValue" />
  <CheckBox id="chk8" disabled label="prueba checkbox" v-model="checkboxValue" />
  <!--Switches -->
  <CheckBox id="sw1" switch label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw2" switch variant="secondary" label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw3" switch variant="warning" label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw4" switch variant="danger" label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw5" switch variant="success" label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw6" switch variant="info" label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw7" switch variant="important" label="prueba switch" v-model="switchValue" />
  <CheckBox id="sw8" switch disabled label="prueba switch" v-model="switchValue" />
</template>

<style scoped>

</style>