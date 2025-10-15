<script setup>
import Tooltip from "@/components/Tooltip/Tooltip.vue";
import Avatar from "@/components/Avatar/Avatar.vue";
import DocsExample from "@/components/DocsExample.vue";

const codeRight = `<Tooltip position=\"right\">\n  <Avatar size=\"lg\" label=\"Sebastian Langer\" hover />\n</Tooltip>`;
const codeTop = `<Tooltip position=\"top\" variant=\"success\">\n  <Avatar size=\"lg\" label=\"Sebastian Langer\" hover />\n</Tooltip>`;
const codeBottom = `<Tooltip position=\"bottom\" variant=\"danger\">\n  <Avatar size=\"lg\" label=\"Sebastian Langer\" hover />\n</Tooltip>`;
const codeLeft = `<Tooltip position=\"left\" variant=\"warning\">\n  <Avatar size=\"lg\" label=\"Sebastian Langer\" hover />\n</Tooltip>`;
const codeCustom = `<Tooltip variant=\"primary\">\n  <template #default>\n    <Avatar color=\"bg-red-300\" size=\"xs\" label=\"Boton\" />\n  </template>\n  <template #text>\n    <div class=\"flex justify-between items-center w-[16rem]\">\n      <div class=\"flex-grow min-w-[5rem]\">\n        <Avatar size=\"xl\" image=\"https://randomuser.me/api/portraits/men/91.jpg\"></Avatar>\n      </div>\n      <div class=\"flex-grow flex items-center flex-wrap\">\n        <span class=\"text-xl\">Jamail Grone</span>\n        <span class=\"text-sm\">Desarrollador de Sistemas</span>\n      </div>\n    </div>\n  </template>\n</Tooltip>`;
</script>
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <DocsExample title="Derecha" description="Posición: right" :code="codeRight">
      <Tooltip position="right">
        <Avatar size="lg" label="Sebastian Langer" hover  />
      </Tooltip>
    </DocsExample>

    <DocsExample title="Arriba" description="Posición: top (success)" :code="codeTop">
      <Tooltip position="top" variant="success">
        <Avatar size="lg" label="Sebastian Langer" hover />
      </Tooltip>
    </DocsExample>

    <DocsExample title="Abajo" description="Posición: bottom (danger)" :code="codeBottom">
      <Tooltip position="bottom" variant="danger">
        <Avatar size="lg" label="Sebastian Langer" hover />
      </Tooltip>
    </DocsExample>

    <DocsExample title="Izquierda" description="Posición: left (warning)" :code="codeLeft">
      <Tooltip position="left" variant="warning">
        <Avatar size="lg" label="Sebastian Langer" hover />
      </Tooltip>
    </DocsExample>

    <DocsExample class="md:col-span-2" title="Contenido personalizado" description="Uso de slots para contenido rico" :code="codeCustom">
      <Tooltip variant="primary">
        <template #default>
          <Avatar color="bg-red-300" size="xs" label="Boton" />
        </template>
        <template #text>
          <div class="flex justify-between items-center w-[16rem]">
            <div class="flex-grow min-w-[5rem]">
              <Avatar size="xl" image="https://randomuser.me/api/portraits/men/91.jpg"></Avatar>
            </div>
            <div class="flex-grow flex items-center flex-wrap">
              <span class="text-xl">Jamail Grone</span>
              <span class="text-sm">Desarrollador de Sistemas</span>
            </div>
          </div>
        </template>
      </Tooltip>
    </DocsExample>
  </div>
</template>

<style scoped>

</style>