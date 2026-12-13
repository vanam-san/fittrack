<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { Plus, Search } from 'lucide-vue-next'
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
import { Textarea } from '@/components/ui/textarea'
import { trackingLabels } from './tracking'
import type { Exercise, ExerciseInput } from '@/services/workouts'

const props = defineProps<{ exercises: Exercise[]; busy: boolean }>()
const emit = defineEmits<{
  save: [input: ExerciseInput, addAnother: boolean]
}>()
// Category keys are lower-cased muscle labels; Select items need a non-empty value.
const allCategories = '__all__'
const id = useId()
const search = ref('')
const category = ref(allCategories)
const draft = ref<ExerciseInput>()
const collator = new Intl.Collator(undefined, {
  sensitivity: 'base',
  numeric: true,
})
const conditioning = new Set(['Burpee', 'Jump Rope', 'Stair Climber'])

function exerciseCategory(exercise: Exercise) {
  if (
    exercise.builtIn &&
    (exercise.tracking === 'distance_duration' ||
      conditioning.has(exercise.name))
  ) {
    return 'Cardio and conditioning'
  }
  return exercise.primaryMuscle.trim() || 'Uncategorized'
}

const categories = computed(() => {
  const groups = new Map<string, { label: string; exercises: Exercise[] }>()
  for (const exercise of props.exercises) {
    const label = exerciseCategory(exercise)
    const key = label.toLocaleLowerCase()
    const group = groups.get(key) ?? { label, exercises: [] }
    group.exercises.push(exercise)
    groups.set(key, group)
  }
  return [...groups].sort(([, a], [, b]) => collator.compare(a.label, b.label))
})

const matching = computed(() => {
  const query = search.value.trim().toLocaleLowerCase()
  return categories.value.flatMap(([key, { label, exercises }]) => {
    if (category.value !== allCategories && category.value !== key) return []
    const matches = exercises.filter((exercise) =>
      [
        exercise.name,
        label,
        exercise.primaryMuscle,
        exercise.secondaryMuscles,
        exercise.equipment,
      ].some((value) => value.toLocaleLowerCase().includes(query)),
    )
    matches.sort((a, b) => collator.compare(a.name, b.name))
    return matches.length ? [{ key, label, exercises: matches }] : []
  })
})

function create() {
  draft.value = {
    name: '',
    primaryMuscle: '',
    secondaryMuscles: '',
    equipment: '',
    tracking: 'weight_reps',
    notes: '',
  }
}

function saved(addAnother: boolean) {
  if (addAnother) {
    create()
  } else {
    draft.value = undefined
  }
  search.value = ''
  category.value = allCategories
}

function submit(event: SubmitEvent) {
  if (!draft.value || props.busy) return
  emit(
    'save',
    { ...draft.value },
    event.submitter?.getAttribute('value') === 'another',
  )
}

defineExpose({ saved })
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-end gap-3">
      <div class="relative w-full @min-[32rem]/main:max-w-xs">
        <Search
          class="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          v-model="search"
          class="ps-9"
          type="search"
          aria-label="Search exercises"
          placeholder="Search exercises"
        />
      </div>
      <div class="grid w-full gap-1.5 @min-[32rem]/main:w-auto">
        <Label :for="`${id}-category`">Category</Label>
        <Select
          :model-value="category"
          @update:model-value="(value) => (category = String(value))"
        >
          <SelectTrigger
            :id="`${id}-category`"
            class="w-full @min-[32rem]/main:w-auto"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem :value="allCategories">All categories</SelectItem>
            <SelectItem
              v-for="[key, group] in categories"
              :key="key"
              :value="key"
            >
              {{ group.label }} ({{ group.exercises.length }})
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="button" :disabled="busy" @click="create"
        ><Plus aria-hidden="true" /> Custom exercise</Button
      >
    </div>
    <form v-if="draft" class="fit-panel space-y-4" @submit.prevent="submit">
      <h2 class="text-lg font-semibold">New exercise</h2>
      <fieldset :disabled="busy" class="grid gap-3 sm:grid-cols-2">
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-name`">Name</Label>
          <Input
            :id="`${id}-name`"
            v-model="draft.name"
            required
            maxlength="100"
          />
        </div>
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-equipment`">Equipment</Label>
          <Input
            :id="`${id}-equipment`"
            v-model="draft.equipment"
            required
            maxlength="80"
          />
        </div>
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-primary`">Primary muscle</Label>
          <Input
            :id="`${id}-primary`"
            v-model="draft.primaryMuscle"
            required
            maxlength="80"
          />
        </div>
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-secondary`">Secondary muscles</Label>
          <Input
            :id="`${id}-secondary`"
            v-model="draft.secondaryMuscles"
            maxlength="160"
          />
        </div>
        <div class="grid min-w-0 gap-1.5">
          <Label :for="`${id}-tracking`">Tracking type</Label>
          <Select
            :model-value="draft.tracking"
            :disabled="busy"
            @update:model-value="
              (value) => draft && (draft.tracking = String(value))
            "
          >
            <SelectTrigger :id="`${id}-tracking`" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="(label, value) in trackingLabels"
                :key="value"
                :value="value"
              >
                {{ label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div class="grid min-w-0 gap-1.5 sm:col-span-2">
          <Label :for="`${id}-notes`">Instructions or notes</Label>
          <Textarea
            :id="`${id}-notes`"
            v-model="draft.notes"
            class="min-h-20"
            maxlength="2000"
          />
        </div>
      </fieldset>
      <div class="flex flex-wrap gap-2">
        <Button type="submit" :disabled="busy">Save exercise</Button>
        <Button type="submit" value="another" variant="outline" :disabled="busy"
          >Save and add another</Button
        >
        <Button
          type="button"
          variant="outline"
          :disabled="busy"
          @click="draft = undefined"
          >Cancel</Button
        >
      </div>
    </form>
    <p v-if="!matching.length" class="fit-panel text-sm text-muted-foreground">
      No exercises match your filters.
    </p>
    <section v-for="group in matching" :key="group.key" class="space-y-3">
      <h2 class="text-lg font-semibold">
        {{ group.label }}
        <span class="ml-1 text-sm font-normal text-muted-foreground">
          ({{ group.exercises.length }})
        </span>
      </h2>
      <ul class="grid gap-3 @min-[44rem]/main:grid-cols-2">
        <li
          v-for="exercise in group.exercises"
          :key="exercise.id"
          class="fit-panel space-y-2"
        >
          <h3 class="font-semibold">{{ exercise.name }}</h3>
          <p class="text-sm text-muted-foreground">
            {{ exercise.primaryMuscle }} · {{ exercise.equipment }} ·
            {{ trackingLabels[exercise.tracking] }}
          </p>
          <p
            v-if="exercise.secondaryMuscles || exercise.builtIn"
            class="text-sm"
          >
            Secondary muscles · {{ exercise.secondaryMuscles || 'None listed' }}
          </p>
          <p v-if="exercise.notes" class="text-sm whitespace-pre-wrap">
            {{ exercise.notes }}
          </p>
        </li>
      </ul>
    </section>
  </div>
</template>
