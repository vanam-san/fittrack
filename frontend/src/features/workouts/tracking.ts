import { formatNumber } from '@/lib/format'
import type { WorkoutSet } from '@/services/workouts'

export const trackingLabels: Record<string, string> = {
  weight_reps: 'Weight and reps',
  reps: 'Reps',
  duration: 'Duration',
  distance_duration: 'Distance and duration',
}

export function tracksReps(tracking: string) {
  return tracking === 'reps' || tracking === 'weight_reps'
}

export function formatSet(set: WorkoutSet, tracking: string) {
  switch (tracking) {
    case 'weight_reps':
      return `${formatNumber(set.weight)} ${set.weightUnit} × ${set.reps}`
    case 'reps':
      return `${set.reps} reps`
    case 'distance_duration':
      return `${formatNumber(set.distanceM)} m in ${set.durationSeconds} sec`
    default:
      return `${set.durationSeconds} sec`
  }
}

export function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const rest = String(seconds % 60).padStart(2, '0')
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`
}
