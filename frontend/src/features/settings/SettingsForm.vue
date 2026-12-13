<script setup lang="ts">
import { reactive, watch } from 'vue'
import { Alert, AlertDescription } from '@/components/ui/alert'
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
import type { Preferences } from '@/services/settings'

const props = defineProps<{
  preferences: Preferences
  firstRun: boolean
  saving: boolean
  error: string
  saved: boolean
}>()
const emit = defineEmits<{ save: [preferences: Preferences] }>()

const form = reactive({ ...props.preferences })
watch(
  () => props.preferences,
  (preferences) => Object.assign(form, preferences),
)

const goals = [
  { field: 'calorieGoal', label: 'Calories', unit: 'kcal', max: 20000 },
  { field: 'proteinGoal', label: 'Protein', unit: 'g', max: 5000 },
  { field: 'carbohydrateGoal', label: 'Carbohydrates', unit: 'g', max: 5000 },
  { field: 'fatGoal', label: 'Fat', unit: 'g', max: 5000 },
] as const

function submit() {
  emit('save', {
    ...form,
    calorieGoal: Number(form.calorieGoal),
    proteinGoal: Number(form.proteinGoal),
    carbohydrateGoal: Number(form.carbohydrateGoal),
    fatGoal: Number(form.fatGoal),
  })
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="submit">
    <fieldset class="space-y-4" :disabled="saving">
      <legend class="mb-3 text-sm font-semibold">
        Profile and preferences
      </legend>
      <div class="space-y-2">
        <Label for="display-name"
          >Display name
          <span class="text-muted-foreground">(optional)</span></Label
        >
        <Input
          id="display-name"
          v-model="form.displayName"
          autocomplete="off"
        />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="space-y-2">
          <Label for="weight-unit">Weight unit</Label>
          <Select
            :model-value="form.weightUnit"
            :disabled="saving"
            @update:model-value="(value) => (form.weightUnit = String(value))"
          >
            <SelectTrigger id="weight-unit" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kg">Kilograms (kg)</SelectItem>
              <SelectItem value="lb">Pounds (lb)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div class="space-y-2">
          <Label for="theme">Appearance</Label>
          <Select
            :model-value="form.theme"
            :disabled="saving"
            @update:model-value="(value) => (form.theme = String(value))"
          >
            <SelectTrigger id="theme" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="system">Match system</SelectItem>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </fieldset>

    <fieldset :disabled="saving">
      <legend class="mb-1 text-sm font-semibold">Daily nutrition goals</legend>
      <p class="mb-4 text-sm text-muted-foreground">
        Leave a field blank or at zero to skip that goal.
      </p>
      <div class="grid grid-cols-2 gap-4">
        <div v-for="goal in goals" :key="goal.field" class="space-y-2">
          <Label :for="goal.field">{{ goal.label }} ({{ goal.unit }})</Label>
          <Input
            :id="goal.field"
            v-model="form[goal.field]"
            type="number"
            min="0"
            :max="goal.max"
            step="1"
          />
        </div>
      </div>
    </fieldset>

    <Alert v-if="error" variant="destructive">
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>
    <div class="flex flex-wrap items-center gap-3">
      <Button type="submit" :disabled="saving">
        {{
          saving
            ? 'Saving…'
            : firstRun
              ? 'Start using FitTrack'
              : 'Save changes'
        }}
      </Button>
      <span v-if="saved" role="status" class="text-sm text-muted-foreground"
        >Settings saved.</span
      >
    </div>
  </form>
</template>
