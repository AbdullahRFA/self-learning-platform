export interface Job { id: string; arrival: number; burst: number; priority?: number }
export interface Segment { id: string; start: number; end: number }
export interface JobMetrics { id: string; completion: number; turnaround: number; waiting: number; response: number }
export interface Schedule { segments: Segment[]; metrics: JobMetrics[] }

function validateJobs(jobs: readonly Job[]) {
  if (!jobs.length || new Set(jobs.map((job) => job.id)).size !== jobs.length || jobs.some((job) => !job.id || !Number.isInteger(job.arrival) || job.arrival < 0 || !Number.isInteger(job.burst) || job.burst <= 0)) throw new Error("Jobs need unique IDs, nonnegative integer arrivals, and positive integer bursts.");
}

export function scheduleJobs(jobs: readonly Job[], policy: "fcfs" | "sjf" | "srtf" | "priority" | "rr", quantum = 1): Schedule {
  validateJobs(jobs);
  if (policy === "rr" && (!Number.isInteger(quantum) || quantum <= 0)) throw new Error("Round Robin quantum must be a positive integer.");
  if (policy === "priority" && jobs.some((job) => !Number.isInteger(job.priority))) throw new Error("Priority scheduling requires an integer priority for every job.");
  const remaining = new Map(jobs.map((job) => [job.id, job.burst]));
  const first = new Map<string, number>();
  const completion = new Map<string, number>();
  const segments: Segment[] = [];
  let time = 0;
  const order = (a: Job, b: Job) => a.arrival - b.arrival || a.id.localeCompare(b.id);
  if (policy === "rr") {
    const pending = [...jobs].sort(order);
    const queue: Job[] = [];
    let cursor = 0;
    while (completion.size < jobs.length) {
      while (cursor < pending.length && pending[cursor]!.arrival <= time) queue.push(pending[cursor++]!);
      if (!queue.length) { time = pending[cursor]!.arrival; continue; }
      const job = queue.shift()!;
      const duration = Math.min(quantum, remaining.get(job.id)!);
      first.set(job.id, first.get(job.id) ?? time);
      segments.push({ id: job.id, start: time, end: time + duration });
      time += duration;
      remaining.set(job.id, remaining.get(job.id)! - duration);
      while (cursor < pending.length && pending[cursor]!.arrival <= time) queue.push(pending[cursor++]!);
      if (remaining.get(job.id)! > 0) queue.push(job); else completion.set(job.id, time);
    }
  } else if (policy === "fcfs" || policy === "sjf" || policy === "priority") {
    const left = new Set(jobs.map((job) => job.id));
    while (left.size) {
      const ready = jobs.filter((job) => left.has(job.id) && job.arrival <= time);
      if (!ready.length) { time = Math.min(...jobs.filter((job) => left.has(job.id)).map((job) => job.arrival)); continue; }
      ready.sort(policy === "fcfs" ? order : policy === "sjf" ? (a, b) => a.burst - b.burst || order(a, b) : (a, b) => a.priority! - b.priority! || order(a, b));
      const job = ready[0]!;
      first.set(job.id, time);
      const end = time + job.burst;
      segments.push({ id: job.id, start: time, end }); time = end; completion.set(job.id, time); left.delete(job.id);
    }
  } else {
    while (completion.size < jobs.length) {
      const ready = jobs.filter((job) => !completion.has(job.id) && job.arrival <= time && remaining.get(job.id)! > 0);
      if (!ready.length) { time = Math.min(...jobs.filter((job) => !completion.has(job.id)).map((job) => job.arrival > time ? job.arrival : Infinity)); continue; }
      ready.sort((a, b) => remaining.get(a.id)! - remaining.get(b.id)! || order(a, b));
      const job = ready[0]!;
      first.set(job.id, first.get(job.id) ?? time);
      const nextArrival = jobs.filter((candidate) => candidate.arrival > time && !completion.has(candidate.id)).reduce((next, candidate) => Math.min(next, candidate.arrival), Infinity);
      const duration = Math.min(remaining.get(job.id)!, nextArrival - time);
      segments.push({ id: job.id, start: time, end: time + duration });
      time += duration; remaining.set(job.id, remaining.get(job.id)! - duration);
      if (remaining.get(job.id) === 0) completion.set(job.id, time);
    }
  }
  return { segments, metrics: [...jobs].sort(order).map((job) => { const ct = completion.get(job.id)!; const tat = ct - job.arrival; return { id: job.id, completion: ct, turnaround: tat, waiting: tat - job.burst, response: first.get(job.id)! - job.arrival }; }) };
}

export interface BankerResult { need: number[][]; safe: boolean; sequence: number[] }
export function bankerSafety(available: readonly number[], allocation: readonly (readonly number[])[], maximum: readonly (readonly number[])[]): BankerResult {
  const count = allocation.length;
  if (!count || maximum.length !== count || allocation.some((row, i) => row.length !== available.length || maximum[i]!.length !== available.length) || [...available, ...allocation.flat(), ...maximum.flat()].some((v) => !Number.isInteger(v) || v < 0)) throw new Error("Banker's matrices must be rectangular nonnegative integer counts.");
  const need = maximum.map((row, i) => row.map((max, j) => { const allocated = allocation[i]![j]!; if (max < allocated) throw new Error("Maximum claim cannot be below allocation."); return max - allocated; }));
  const work = [...available]; const done = new Set<number>(); const sequence: number[] = [];
  while (true) {
    const candidate = allocation.findIndex((_, i) => !done.has(i) && need[i]!.every((value, j) => value <= work[j]!));
    if (candidate < 0) break;
    done.add(candidate); sequence.push(candidate);
    allocation[candidate]!.forEach((value, j) => { work[j] = work[j]! + value; });
  }
  return { need, safe: done.size === count, sequence };
}

export function pageFaults(references: readonly number[], frames: number, policy: "fifo" | "opt" | "lru"): { faults: number; hits: number } {
  if (!Number.isInteger(frames) || frames < 1 || references.some((page) => !Number.isInteger(page))) throw new Error("Provide integer page references and at least one frame.");
  const memory: number[] = []; const lastUsed = new Map<number, number>(); let faults = 0; let hits = 0; let fifoNext = 0;
  references.forEach((page, index) => {
    if (memory.includes(page)) { hits++; lastUsed.set(page, index); return; }
    faults++;
    if (memory.length < frames) memory.push(page);
    else {
      let victim = 0;
      if (policy === "lru") victim = memory.reduce((best, item, i) => (lastUsed.get(item) ?? -1) < (lastUsed.get(memory[best]!) ?? -1) ? i : best, 0);
      if (policy === "opt") victim = memory.reduce((best, item, i) => {
        const next = references.slice(index + 1).indexOf(item); const bestNext = references.slice(index + 1).indexOf(memory[best]!);
        return (next < 0 ? Infinity : next) > (bestNext < 0 ? Infinity : bestNext) ? i : best;
      }, 0);
      if (policy === "fifo") { victim = fifoNext; fifoNext = (fifoNext + 1) % frames; }
      memory[victim] = page;
    }
    lastUsed.set(page, index);
  });
  return { faults, hits };
}

export function translatePagedAddress(virtualAddress: number, pageSize: number, pageTable: readonly number[]): { page: number; offset: number; frame: number; physicalAddress: number } {
  if (!Number.isSafeInteger(virtualAddress) || virtualAddress < 0 || !Number.isSafeInteger(pageSize) || pageSize <= 0 || !pageTable.length || pageTable.some((frame) => !Number.isSafeInteger(frame) || frame < 0)) throw new Error("Provide a nonnegative address, positive page size, and valid page table.");
  const page = Math.floor(virtualAddress / pageSize); const offset = virtualAddress % pageSize;
  const frame = pageTable[page];
  if (frame === undefined) throw new Error("Virtual page is outside the page table.");
  return { page, offset, frame, physicalAddress: frame * pageSize + offset };
}

export type DiskPolicy = "fcfs" | "sstf" | "scan" | "cscan" | "look" | "clook";
export function diskMovement(requests: readonly number[], head: number, policy: DiskPolicy, direction: "up" | "down" = "up", maxCylinder = 199): { order: number[]; movement: number } {
  if (!requests.length || !Number.isInteger(head) || !Number.isInteger(maxCylinder) || head < 0 || head > maxCylinder || requests.some((r) => !Number.isInteger(r) || r < 0 || r > maxCylinder)) throw new Error("Requests and head must be valid cylinders within the disk range.");
  const pending = [...requests]; const order: number[] = []; let position = head; let movement = 0;
  const visit = (next: number) => { movement += Math.abs(next - position); position = next; order.push(next); };
  if (policy === "fcfs") pending.forEach(visit);
  else if (policy === "sstf") while (pending.length) { pending.sort((a, b) => Math.abs(a - position) - Math.abs(b - position) || a - b); visit(pending.shift()!); }
  else {
    const up = pending.filter((r) => r >= head).sort((a, b) => a - b);
    const down = pending.filter((r) => r < head).sort((a, b) => b - a);
    const first = direction === "up" ? up : down; const second = direction === "up" ? down : up;
    const circularSecond = direction === "up" ? [...down].reverse() : [...up].reverse();
    first.forEach(visit);
    if (policy === "scan" || policy === "cscan") {
      const endpoint = direction === "up" ? maxCylinder : 0;
      if (position !== endpoint) { movement += Math.abs(endpoint - position); position = endpoint; }
    }
    const tail = policy === "cscan" || policy === "clook" ? circularSecond : second;
    if ((policy === "cscan" || policy === "clook") && tail.length) {
      const wrap = policy === "cscan" ? (direction === "up" ? 0 : maxCylinder) : tail[0]!;
      movement += Math.abs(wrap - position); position = wrap;
    }
    tail.forEach(visit);
  }
  return { order, movement };
}
