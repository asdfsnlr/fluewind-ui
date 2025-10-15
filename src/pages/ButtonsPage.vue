<script setup>
import Button from "@/components/Button/Button.vue";
import DocsExample from "@/components/DocsExample.vue";
const clicked = (value) => {
  console.log('button has been clicked!');
  console.log(value);
}

const codeVariants = `<Button variant=\"primary\" />\n<Button variant=\"secondary\" icon=\"mdi:edit\" />\n<Button variant=\"link\" icon=\"mdi:pencil\" />\n<Button outlined icon=\"mdi:edit\" />\n<Button subtle rounded icon=\"mdi:map\" />`;

const codeShapes = `<Button icon-only icon=\"mdi:home\" rounded variant=\"danger\" />\n<Button icon-only icon=\"mdi:cog\" size=\"sm\" circle variant=\"success\" />\n<Button rounded-l variant=\"info\" />\n<Button rounded-r variant=\"warning\" />\n<Button rounded-t variant=\"info\" />\n<Button rounded-b variant=\"important\" />`;

const codeIcons = `<Button rounded-l icon=\"mdi:air-horn\" variant=\"important\" />\n<Button rounded-r icon=\"mdi:alert-circle\" variant=\"success\" />\n<Button rounded-l icon=\"mdi:airballoon\" icon-only />\n<Button rounded-r icon=\"mdi:plane\" icon-only variant=\"danger\"/>`;

const codeDisabled = `<Button disabled />\n<Button disabled icon=\"mdi:wifi\" />\n<Button disabled icon=\"mdi:network\" rounded />\n<Button disabled icon-only icon=\"mdi:database\" rounded />\n<Button disabled icon-only icon=\"mdi:flask-empty\" circle />`;
</script>

<template>
  <div class="space-y-6">
    <DocsExample title="Variantes" description="Diferentes variantes y estilos (outlined, subtle)" :code="codeVariants">
      <div class="flex flex-wrap gap-2">
        <Button variant="primary" @click="clicked(20)"/>
        <Button icon="mdi:edit" variant="secondary" />
        <Button icon="mdi:pencil" variant="link" />
        <Button icon="mdi:edit" outlined />
        <Button icon="mdi:map" rounded subtle />
      </div>
    </DocsExample>

    <DocsExample title="Formas y tamaños" description="Icon-only, circle y bordes redondeados" :code="codeShapes">
      <div class="flex flex-wrap gap-2">
        <Button icon-only icon="mdi:home" rounded variant="danger" />
        <Button icon-only icon="mdi:cog" size="sm" circle variant="success" />
        <Button rounded-l variant="info" />
        <Button rounded-r variant="warning" />
        <Button rounded-t variant="info"/>
        <Button rounded-b variant="important" />
      </div>
    </DocsExample>

    <DocsExample title="Con íconos" description="Botones con íconos en distintas variantes" :code="codeIcons">
      <div class="flex flex-wrap gap-2">
        <Button rounded-l icon="mdi:air-horn" variant="important" />
        <Button rounded-r icon="mdi:alert-circle" variant="success" />
        <Button rounded-l icon="mdi:airballoon" icon-only />
        <Button rounded-r icon="mdi:plane" icon-only variant="danger"/>
      </div>
    </DocsExample>

    <DocsExample title="Deshabilitados" description="Estados disabled, respetando variantes y estilos" :code="codeDisabled">
      <div class="flex flex-wrap gap-2">
        <Button disabled />
        <Button disabled icon="mdi:wifi" />
        <Button disabled icon="mdi:network" rounded />
        <Button disabled icon-only icon="mdi:database" rounded />
        <Button disabled icon-only icon="mdi:flask-empty" circle />
      </div>
    </DocsExample>
  </div>
</template>

<style scoped>

</style>