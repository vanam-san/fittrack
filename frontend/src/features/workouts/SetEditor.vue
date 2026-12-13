<script setup lang="ts">
import { computed, reactive, useId, watch } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { tracksReps } from './tracking'
import type { SetInput, WorkoutSet } from '@/services/workouts'

const props = defineProps<{
  set: WorkoutSet
  index: number
  tracking: string
  busy: boolean
}>()
const emit = defineEmits<{ save: [input: SetInput] }>()
const id = useId()
const draft = reactive({ ...props.set })
const dirty = computed(() =>
  Object.keys(props.set).some((key) => {
    const field = key as keyof WorkoutSet
    return draft[field] !== props.set[field]
  }),
)

// The parent reloads every set after a save. Keep local edits in rows whose
// persisted fields are identical across those responses.
watch(
  () => props.set,
  (saved, previous) => {
    if (
      Object.keys(saved).some((key) => {
        const field = key as keyof WorkoutSet
        return saved[field] !== previous[field]
      })
    )
      Object.assign(draft, saved)
  },
)

function submit(event: SubmitEvent) {
  const action = (event.submitter as HTMLButtonElement | null)?.value
  const done = action === 'draft' ? props.set.done : action !== 'undo'
  const { weight, weightUnit, reps, durationSeconds, distanceM, notes } = draft
  emit('save', {
    weight,
    weightUnit,
    reps,
    durationSeconds,
    distanceM,
    notes,
    done,
  })
}
</script>

<template>
  <form class="rounded-xl border px-3 py-2.5" @submit.prevent="submit">
    <fieldset :disabled="busy" class="space-y-2">
      <legend class="flex items-center gap-2 px-0 text-sm font-semibold">
        Set {{ index + 1 }}
        <Badge v-if="set.done" variant="secondary">Logged</Badge>
      </legend>
      <div class="flex flex-wrap items-end gap-2">
        <div v-if="tracking === 'weight_reps'" class="grid w-22 gap-1.5">
          <Label :for="`${id}-weight`">Weight ({{ set.weightUnit }})</Label>
          <Input
            :id="`${id}-weight`"
            v-model.number="draft.weight"
            type="number"
            min="0"
            step="any"
            required
          />
        </div>
        <div v-if="tracksReps(tracking)" class="grid w-18 gap-1.5">
          <Label :for="`${id}-reps`">Reps</Label>
          <Input
            :id="`${id}-reps`"
            v-model.number="draft.reps"
            type="number"
            min="0"
            max="999"
            required
          />
        </div>
        <div v-else class="grid w-26 gap-1.5">
          <Label :for="`${id}-duration`">Duration (sec)</Label>
          <Input
            :id="`${id}-duration`"
            v-model.number="draft.durationSeconds"
            type="number"
            min="0"
            max="86400"
            required
          />
        </div>
        <div v-if="tracking === 'distance_duration'" class="grid w-24 gap-1.5">
          <Label :for="`${id}-distance`">Distance (m)</Label>
          <Input
            :id="`${id}-distance`"
            v-model.number="draft.distanceM"
            type="number"
            min="0"
            max="1000000"
            step="any"
            required
          />
        </div>
        <div class="grid min-w-32 flex-1 gap-1.5">
          <Label :for="`${id}-notes`">Set notes</Label>
          <Input :id="`${id}-notes`" v-model="draft.notes" maxlength="1000" />
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <Button v-if="!set.done" type="submit" value="log" :disabled="busy"
          >Log set</Button
        >
        <Button
          v-if="dirty"
          type="submit"
          value="draft"
          variant="outline"
          :disabled="busy"
          >{{ set.done ? 'Save changes' : 'Save draft' }}</Button
        >
        <Button
          v-if="set.done"
          type="submit"
          value="undo"
          variant="ghost"
          :disabled="busy"
          >Mark incomplete</Button
        >
      </div>
    </fieldset>
  </form>
</template>
