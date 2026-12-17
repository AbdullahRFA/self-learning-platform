export function annualDowntimeMinutes(availabilityPercent: number, periodMinutes = 365 * 24 * 60): number {
  if (!Number.isFinite(availabilityPercent) || availabilityPercent < 0 || availabilityPercent > 100) throw new RangeError("Availability must be between 0 and 100 percent.");
  if (!Number.isFinite(periodMinutes) || periodMinutes < 0) throw new RangeError("Period must be a non-negative number of minutes.");
  return (1 - availabilityPercent / 100) * periodMinutes;
}

export function replicationLagSeconds(primaryTimestamp: number, replicaTimestamp: number): number {
  if (!Number.isFinite(primaryTimestamp) || !Number.isFinite(replicaTimestamp)) throw new RangeError("Timestamps must be finite numbers.");
  return Math.max(0, primaryTimestamp - replicaTimestamp);
}
