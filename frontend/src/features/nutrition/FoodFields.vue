<script setup lang="ts">
import { useId } from 'vue'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { nutrientFields } from './food'
import type { Food } from '@/services/nutrition'

const food = defineModel<Food>({ required: true })
const id = useId()
</script>

<template>
  <div class="space-y-3">
    <div class="grid gap-3 sm:grid-cols-2">
      <div class="grid min-w-0 gap-1.5">
        <Label :for="`${id}-name`">Food or drink name</Label>
        <Input
          :id="`${id}-name`"
          v-model="food.name"
          required
          maxlength="100"
        />
      </div>
      <div class="grid min-w-0 gap-1.5">
        <Label :for="`${id}-serving`">One serving</Label>
        <Input
          :id="`${id}-serving`"
          v-model="food.serving"
          required
          maxlength="100"
          placeholder="e.g. 100 g or 1 cup"
        />
      </div>
    </div>
    <fieldset class="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <legend class="mb-2 text-sm font-semibold">Nutrients per serving</legend>
      <div
        v-for="field in nutrientFields"
        :key="field.key"
        class="grid min-w-0 gap-1.5"
      >
        <Label :for="`${id}-${field.key}`"
          >{{ field.label }} ({{ field.unit }})</Label
        >
        <Input
          :id="`${id}-${field.key}`"
          v-model.number="food[field.key]"
          type="number"
          min="0"
          :max="field.max"
          step="any"
          required
        />
      </div>
    </fieldset>
  </div>
</template>
