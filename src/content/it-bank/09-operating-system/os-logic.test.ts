import { describe, expect, it } from "vitest";
import { bankerSafety, diskMovement, pageFaults, scheduleJobs, translatePagedAddress } from "./os-logic";

describe("CPU scheduling", () => {
  const jobs = [{ id: "P1", arrival: 0, burst: 5 }, { id: "P2", arrival: 1, burst: 3 }];
  it("computes FCFS, nonpreemptive SJF and preemptive SRTF metrics", () => {
    expect(scheduleJobs(jobs, "fcfs").metrics).toEqual([{ id: "P1", completion: 5, turnaround: 5, waiting: 0, response: 0 }, { id: "P2", completion: 8, turnaround: 7, waiting: 4, response: 4 }]);
    expect(scheduleJobs(jobs, "sjf").segments.map(({ id }) => id)).toEqual(["P1", "P2"]);
    expect(scheduleJobs(jobs, "srtf").segments).toEqual([{ id: "P1", start: 0, end: 1 }, { id: "P2", start: 1, end: 4 }, { id: "P1", start: 4, end: 8 }]);
  });
  it("applies priority tie rules and round-robin quantum", () => {
    expect(scheduleJobs([{ ...jobs[0]!, priority: 2 }, { ...jobs[1]!, priority: 1 }], "priority").segments.map(({ id }) => id)).toEqual(["P1", "P2"]);
    expect(scheduleJobs(jobs, "rr", 2).segments).toEqual([{ id: "P1", start: 0, end: 2 }, { id: "P2", start: 2, end: 4 }, { id: "P1", start: 4, end: 6 }, { id: "P2", start: 6, end: 7 }, { id: "P1", start: 7, end: 8 }]);
  });
});

describe("Banker's safety", () => {
  it("computes Need and deterministic safe sequence", () => {
    expect(bankerSafety([3], [[1], [1]], [[3], [2]])).toEqual({ need: [[2], [1]], safe: true, sequence: [0, 1] });
  });
  it("identifies an unsafe state", () => {
    expect(bankerSafety([0], [[1], [1]], [[3], [3]]).safe).toBe(false);
  });
});

describe("page replacement", () => {
  const trace = [1, 2, 3, 1, 4];
  it("counts FIFO, OPT and LRU faults and hits", () => {
    expect(pageFaults([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3, "fifo")).toEqual({ faults: 9, hits: 3 });
    expect(pageFaults([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3, "opt")).toEqual({ faults: 7, hits: 5 });
    expect(pageFaults([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3, "lru")).toEqual({ faults: 10, hits: 2 });
    expect(pageFaults(trace, 3, "fifo")).toEqual({ faults: 4, hits: 1 });
    expect(pageFaults(trace, 3, "opt")).toEqual({ faults: 4, hits: 1 });
    expect(pageFaults(trace, 3, "lru")).toEqual({ faults: 4, hits: 1 });
  });
});

describe("paging address translation", () => {
  it("replaces page number with frame and retains offset", () => {
    expect(translatePagedAddress(3221, 1024, [2, 3, 7, 9])).toEqual({ page: 3, offset: 149, frame: 9, physicalAddress: 9365 });
    expect(() => translatePagedAddress(4096, 1024, [0, 1, 2, 3])).toThrow("outside the page table");
  });
});

describe("disk scheduling movement", () => {
  const requests = [82, 170, 43, 140, 24, 16, 190];
  it("calculates FCFS and SSTF movement", () => {
    expect(diskMovement(requests, 50, "fcfs").movement).toBe(642);
    expect(diskMovement(requests, 50, "sstf").movement).toBe(208);
  });
  it("distinguishes SCAN endpoint and LOOK request boundary", () => {
    expect(diskMovement(requests, 50, "scan").movement).toBe(332);
    expect(diskMovement(requests, 50, "look").movement).toBe(314);
  });
  it("counts C-SCAN and C-LOOK wrap movement", () => {
    expect(diskMovement(requests, 50, "cscan").movement).toBe(391);
    expect(diskMovement(requests, 50, "clook").movement).toBe(341);
  });
});
