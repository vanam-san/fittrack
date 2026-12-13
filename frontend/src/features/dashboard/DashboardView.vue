<script setup lang="ts">
import { Activity, Dumbbell, Flame, Scale } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import NutritionTotals from '@/features/nutrition/NutritionTotals.vue'
import { formatDate, formatNumber, localDate } from '@/lib/format'
import { formatWeight } from '@/lib/weight'
import { loadNutritionDay, type Day } from '@/services/nutrition'
import type { Preferences } from '@/services/settings'
import {
  loadWeightOverview,
  type Overview as WeightOverview,
} from '@/services/weight'
import { loadWorkouts, type Overview } from '@/services/workouts'

const props = defineProps<{ preferences: Preferences }>()
const emit = defineEmits<{
  navigate: [page: 'nutrition' | 'workouts' | 'weight']
}>()
const nutrition = ref<Day>()
const workouts = ref<Overview>()
const weight = ref<WeightOverview>()
const nutritionError = ref(false)
const workoutError = ref(false)
const weightError = ref(false)

const now = new Date()
const today = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
}).format(now)

onMounted(async () => {
  // Each card can still show its data if one of the other services fails.
  const [journal, training, measurements] = await Promise.allSettled([
    Promise.resolve().then(() => loadNutritionDay(localDate(now))),
    Promise.resolve().then(() => loadWorkouts(props.preferences.weightUnit)),
    Promise.resolve().then(() => loadWeightOverview()),
  ])
  if (journal.status === 'fulfilled') nutrition.value = journal.value
  else nutritionError.value = true
  if (training.status === 'fulfilled') workouts.value = training.value
  else workoutError.value = true
  if (measurements.status === 'fulfilled') weight.value = measurements.value
  else weightError.value = true
})

const goalFields = [
  { label: 'Calories', unit: 'kcal', goal: 'calorieGoal', total: 'calories' },
  { label: 'Protein', unit: 'g', goal: 'proteinGoal', total: 'protein' },
  {
    label: 'Carbohydrates',
    unit: 'g',
    goal: 'carbohydrateGoal',
    total: 'carbohydrates',
  },
  { label: 'Fat', unit: 'g', goal: 'fatGoal', total: 'fat' },
] as const

// Compare today's intake with each goal that is set.
const goals = computed(() =>
  goalFields
    .filter((field) => props.preferences[field.goal] > 0)
    .map((field) => {
      const target = props.preferences[field.goal]
      const eaten = nutrition.value?.total[field.total] ?? 0
      return {
        ...field,
        target,
        eaten,
        percent: Math.min(100, Math.round((eaten / target) * 100)),
      }
    }),
)
</script>

<template>
  <div class="fit-page">
    <header class="space-y-2">
      <p class="text-sm text-muted-foreground">{{ today }}</p>
      <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">
        Dashboard
      </h1>
      <p
        v-if="preferences.displayName"
        class="text-muted-foreground wrap-anywhere"
      >
        Welcome, {{ preferences.displayName }}.
      </p>
    </header>

    <div
      class="grid gap-4 @min-[32rem]/main:grid-cols-2 @min-[48rem]/main:grid-cols-3"
    >
      <Card role="region" aria-labelledby="nutrition-title">
        <CardHeader class="flex items-center gap-3">
          <span class="fit-icon"><Flame :size="18" aria-hidden="true" /></span>
          <h2 id="nutrition-title" class="font-semibold">Today’s nutrition</h2>
        </CardHeader>
        <CardContent class="flex-1 space-y-4">
          <NutritionTotals
            v-if="nutrition?.groups?.some((group) => group.entries?.length)"
            :total="nutrition.total"
          />
          <p v-else class="text-muted-foreground">
            {{
              nutritionError
                ? 'Could not load today’s nutrition.'
                : nutrition
                  ? 'No food logged today.'
                  : 'Loading nutrition…'
            }}
          </p>
          <ul
            v-if="goals.length && nutrition"
            class="space-y-3 border-t border-border pt-3"
            aria-label="Daily goals"
          >
            <li v-for="goal in goals" :key="goal.goal" class="space-y-1.5">
              <p class="flex justify-between gap-2">
                <span class="text-muted-foreground">{{ goal.label }}</span>
                <span class="tabular-nums"
                  >{{ formatNumber(goal.eaten) }} /
                  {{ formatNumber(goal.target) }} {{ goal.unit }}</span
                >
              </p>
              <Progress
                :model-value="goal.percent"
                :aria-label="`${goal.label}: ${goal.percent}% of daily goal`"
              />
            </li>
          </ul>
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            variant="outline"
            @click="emit('navigate', 'nutrition')"
            >Open journal</Button
          >
        </CardFooter>
      </Card>
      <Card role="region" aria-labelledby="weight-title">
        <CardHeader class="flex items-center gap-3">
          <span class="fit-icon"><Scale :size="18" aria-hidden="true" /></span>
          <h2 id="weight-title" class="font-semibold">Latest weight</h2>
        </CardHeader>
        <CardContent class="flex-1 space-y-4">
          <div v-if="weight?.latest">
            <p class="text-xl font-semibold tabular-nums">
              {{ formatWeight(weight.latest.weightKg, preferences.weightUnit) }}
            </p>
            <p class="text-muted-foreground">
              {{ formatDate(weight.latest.date) }}
            </p>
          </div>
          <p v-else class="text-muted-foreground">
            {{
              weightError
                ? 'Could not load weight.'
                : weight
                  ? 'No measurements recorded yet.'
                  : 'Loading weight…'
            }}
          </p>
          <p v-if="weight?.goalKg != null" class="text-muted-foreground">
            Target {{ formatWeight(weight.goalKg, preferences.weightUnit) }}
          </p>
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            variant="outline"
            @click="emit('navigate', 'weight')"
            >Open weight log</Button
          >
        </CardFooter>
      </Card>
      <Card role="region" aria-labelledby="workout-title">
        <CardHeader class="flex items-center gap-3">
          <span class="fit-icon"
            ><Dumbbell :size="18" aria-hidden="true"
          /></span>
          <h2 id="workout-title" class="font-semibold">Workouts</h2>
        </CardHeader>
        <CardContent class="flex-1">
          <div v-if="workouts?.active">
            <p class="font-medium">{{ workouts.active.name }}</p>
            <p class="text-muted-foreground">
              {{
                workouts.active.status === 'paused'
                  ? 'Paused workout'
                  : 'Workout in progress'
              }}
            </p>
          </div>
          <div v-else-if="workouts?.history?.[0]">
            <p class="font-medium">{{ workouts.history[0].name }}</p>
            <p class="text-muted-foreground">
              Completed {{ formatDate(workouts.history[0].date) }}
            </p>
          </div>
          <p v-else class="text-muted-foreground">
            {{
              workoutError
                ? 'Could not load workouts.'
                : workouts
                  ? 'No workouts recorded yet.'
                  : 'Loading workouts…'
            }}
          </p>
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            variant="outline"
            @click="emit('navigate', 'workouts')"
          >
            {{ workouts?.active ? 'Open current workout' : 'Open workouts' }}
          </Button>
        </CardFooter>
      </Card>
    </div>

    <Card role="region" aria-labelledby="activity-title">
      <CardHeader class="flex items-center gap-3">
        <span class="fit-icon"><Activity :size="18" aria-hidden="true" /></span>
        <h2 id="activity-title" class="font-semibold">Recent activity</h2>
      </CardHeader>
      <CardContent>
        <ul v-if="workouts?.history?.length" class="divide-y">
          <li
            v-for="session in workouts.history.slice(0, 3)"
            :key="session.id"
            class="flex flex-wrap justify-between gap-2 py-2"
          >
            <span>{{ session.name }}</span>
            <span class="text-muted-foreground">{{
              formatDate(session.date)
            }}</span>
          </li>
        </ul>
        <p v-else-if="workouts" class="text-muted-foreground">
          Completed workouts will appear here.
        </p>
        <p v-else class="text-muted-foreground">
          {{
            workoutError
              ? 'Could not load recent workouts.'
              : 'Loading recent workouts…'
          }}
        </p>
      </CardContent>
    </Card>
  </div>
</template>
