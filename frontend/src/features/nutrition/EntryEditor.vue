<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import FoodFields from './FoodFields.vue'
import NutritionTotals from './NutritionTotals.vue'
import { categoryLabels } from './food'
import type { Entry, Food, LogPlacement } from '@/services/nutrition'

const props = defineProps<{ entry: Entry; presets: Food[]; busy: boolean }>()
const emit = defineEmits<{
  save: [entry: Entry]
  logPreset: [id: number, placement: LogPlacement]
  cancel: []
}>()
const id = useId()
const placement = ref<LogPlacement>({
  date: props.entry.date,
  category: props.entry.category,
  quantity: props.entry.quantity,
})
const food = ref<Food>({ ...props.entry.food })
const presetId = ref(props.entry.id === 0 ? props.entry.food.id : 0)
const preset = computed(() =>
  props.presets.find((item) => item.id === presetId.value),
)

function submit() {
  if (preset.value) {
    emit('logPreset', preset.value.id, { ...placement.value })
  } else {
    emit('save', {
      ...props.entry,
      ...placement.value,
      food: { ...food.value },
    })
  }
}
</script>

<template>
  <form class="fit-panel space-y-4" @submit.prevent="submit">
    <h2 class="text-lg font-semibold">
      {{ entry.id ? 'Edit entry' : 'Add food or drink' }}
    </h2>
    <fieldset :disabled="busy" class="space-y-4">
      <div v-if="!entry.id && presets.length" class="grid min-w-0 gap-1.5">
        <Label :for="`${id}-source`">Food source</Label>
        <Select
          :model-value="presetId"
          :disabled="busy"
          @update:model-value="(value) => (presetId = Number(value))"
        >
          <SelectTrigger :id="`${id}-source`" class="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem :value="0">Enter manually</SelectItem>
            <SelectItem v-for="item in presets" :key="item.id" :value="item.id">
              {{ item.name }} · {{ item.serving }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div v-if="preset" class="rounded-xl border px-3 py-2">
        <p class="text-sm font-semibold">
          {{ preset.name }} · {{ preset.serving }} per serving
        </p>
        <NutritionTotals :total="preset" class="mt-1" />
      </div>
      <FoodFields v-else v-model="food" />
      <div class="grid gap-3 sm:grid-cols-3">
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-date`">Date</Label>
          <Input
            :id="`${id}-date`"
            v-model="placement.date"
            type="date"
            required
            min="0001-01-01"
            max="9999-12-31"
          />
        </div>
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-category`">Category</Label>
          <Select
            :model-value="placement.category"
            :disabled="busy"
            @update:model-value="
              (value) => (placement.category = String(value))
            "
          >
            <SelectTrigger :id="`${id}-category`" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="(label, value) in categoryLabels"
                :key="value"
                :value="value"
              >
                {{ label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-quantity`">Servings consumed</Label>
          <Input
            :id="`${id}-quantity`"
            v-model.number="placement.quantity"
            type="number"
            min="0.000001"
            max="1000"
            step="any"
            required
          />
        </div>
      </div>
    </fieldset>
    <div class="flex gap-2">
      <Button type="submit" :disabled="busy">{{
        entry.id ? 'Save changes' : 'Log entry'
      }}</Button>
      <Button
        type="button"
        variant="outline"
        :disabled="busy"
        @click="emit('cancel')"
        >Cancel</Button
      >
    </div>
  </form>
</template>
