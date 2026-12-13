<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-vue-next'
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
import { tracksReps } from './tracking'
import type { Exercise, Plan, Routine } from '@/services/workouts'

const props = defineProps<{
  routine: Routine
  exercises: Exercise[]
  busy: boolean
}>()
const emit = defineEmits<{ save: [routine: Routine]; cancel: [] }>()
const id = useId()
const name = ref(props.routine.name)
const plans = ref<Plan[]>(
  (props.routine.exercises ?? []).map((plan) => ({ ...plan })),
)
const exerciseId = ref(props.exercises[0]?.id ?? 0)
const library = computed(
  () => new Map(props.exercises.map((exercise) => [exercise.id, exercise])),
)

// Plans have no persisted id and the same exercise can appear twice, so each
// row gets a local key that follows it when the list is reordered.
const rowKeys = new WeakMap<Plan, number>()
let nextKey = 0
function rowKey(plan: Plan) {
  let key = rowKeys.get(plan)
  if (key === undefined) {
    key = nextKey++
    rowKeys.set(plan, key)
  }
  return key
}

function addExercise() {
  if (!exerciseId.value || plans.value.length >= 50) return
  plans.value.push({
    exerciseId: exerciseId.value,
    plannedSets: 3,
    plannedReps: 8,
    restSeconds: 90,
  })
}

function move(index: number, step: number) {
  const plan = plans.value[index]
  const destination = index + step
  if (!plan || destination < 0 || destination >= plans.value.length) return
  plans.value.splice(index, 1)
  plans.value.splice(destination, 0, plan)
}
</script>

<template>
  <form
    class="fit-panel space-y-5"
    @submit.prevent="emit('save', { id: routine.id, name, exercises: plans })"
  >
    <h2 class="text-lg font-semibold">
      {{ routine.id ? 'Edit routine' : 'New routine' }}
    </h2>
    <fieldset :disabled="busy" class="space-y-4">
      <div class="grid min-w-0 gap-1.5">
        <Label :for="`${id}-name`">Routine name</Label>
        <Input :id="`${id}-name`" v-model="name" required maxlength="100" />
      </div>
      <ol class="space-y-3">
        <li
          v-for="(plan, index) in plans"
          :key="rowKey(plan)"
          class="space-y-3 rounded-xl border p-3"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-medium"
              >{{ index + 1 }}. {{ library.get(plan.exerciseId)?.name }}</span
            >
            <div class="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                :disabled="index === 0"
                :aria-label="'Move exercise ' + (index + 1) + ' up'"
                @click="move(index, -1)"
                ><ArrowUp
              /></Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                :disabled="index === plans.length - 1"
                :aria-label="'Move exercise ' + (index + 1) + ' down'"
                @click="move(index, 1)"
                ><ArrowDown
              /></Button>
              <Button
                type="button"
                variant="destructive"
                size="icon-sm"
                :aria-label="'Remove exercise ' + (index + 1)"
                @click="plans.splice(index, 1)"
                ><Trash2
              /></Button>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div class="grid min-w-0 gap-1.5">
              <Label :for="`${id}-${rowKey(plan)}-sets`">Planned sets</Label>
              <Input
                :id="`${id}-${rowKey(plan)}-sets`"
                v-model.number="plan.plannedSets"
                type="number"
                required
                min="1"
                max="50"
              />
            </div>
            <div
              v-if="tracksReps(library.get(plan.exerciseId)?.tracking ?? '')"
              class="grid min-w-0 gap-1.5"
            >
              <Label :for="`${id}-${rowKey(plan)}-reps`">Planned reps</Label>
              <Input
                :id="`${id}-${rowKey(plan)}-reps`"
                v-model.number="plan.plannedReps"
                type="number"
                required
                min="1"
                max="999"
              />
            </div>
            <div class="grid min-w-0 gap-1.5">
              <Label :for="`${id}-${rowKey(plan)}-rest`">Rest (sec)</Label>
              <Input
                :id="`${id}-${rowKey(plan)}-rest`"
                v-model.number="plan.restSeconds"
                type="number"
                required
                min="0"
                max="3600"
              />
            </div>
          </div>
        </li>
      </ol>
      <div class="flex flex-wrap items-end gap-2">
        <div class="grid min-w-0 flex-1 gap-1.5">
          <Label :for="`${id}-exercise`">Exercise</Label>
          <Select
            :model-value="exerciseId"
            :disabled="busy"
            @update:model-value="(value) => (exerciseId = Number(value))"
          >
            <SelectTrigger :id="`${id}-exercise`" class="w-full">
              <SelectValue placeholder="Choose an exercise" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="exercise in exercises"
                :key="exercise.id"
                :value="exercise.id"
              >
                {{ exercise.name }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          variant="outline"
          :disabled="!exerciseId || plans.length >= 50"
          @click="addExercise"
          ><Plus aria-hidden="true" /> Add exercise</Button
        >
      </div>
    </fieldset>
    <div class="flex gap-2">
      <Button type="submit" :disabled="busy || !plans.length"
        >Save routine</Button
      >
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
