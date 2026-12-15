export const written = [
  {
    id: "09-wr-01", subtopicSlug: "9-2-process", marks: 5,
    question: "For P1=(AT 0, BT 5) and P2=(AT 1, BT 3), draw the non-preemptive SJF schedule and calculate CT, TAT and WT for each process.",
    modelAnswer: "At t=0 only P1 is ready, so the schedule is P1 0–5, P2 5–8. P1: CT=5, TAT=5−0=5, WT=5−5=0. P2: CT=8, TAT=8−1=7, WT=7−3=4. Average WT=(0+4)/2=2.",
    rubric: [{ criterion: "Correct Gantt order and intervals", points: 2 }, { criterion: "Correct CT and TAT values", points: 2 }, { criterion: "Correct waiting times and average", points: 1 }],
  },
  {
    id: "09-wr-02", subtopicSlug: "9-3-deadlock", marks: 5,
    question: "Available=[3]. P1 Allocation=1, Max=3; P2 Allocation=1, Max=2. Calculate Need and give a safe sequence or explain why none exists.",
    modelAnswer: "Need(P1)=3−1=2 and Need(P2)=2−1=1. With Work=3, P1 can finish, release one unit and make Work=4; then P2 can finish. Safe sequence: ⟨P1,P2⟩. (P2 first is also safe.)",
    rubric: [{ criterion: "Correct Need values", points: 2 }, { criterion: "Valid Work/release reasoning", points: 2 }, { criterion: "Valid safe sequence", points: 1 }],
  },
  {
    id: "09-wr-03", subtopicSlug: "9-5-paging", marks: 10,
    question: "Using three initially empty frames and reference string 1,2,3,4,1,2,5,1,2,3,4,5, trace FIFO, OPT and LRU. Report page faults and hit ratios.",
    modelAnswer: "FIFO: 9 faults and 3 hits, so hit ratio 3/12=25%. OPT: 7 faults and 5 hits, so 5/12≈41.67%. LRU: 10 faults and 2 hits, so 2/12≈16.67%. A trace must update frames on each miss; OPT evicts the page used farthest in the future, LRU the least recently referenced, and FIFO the oldest resident page.",
    rubric: [{ criterion: "Accurate FIFO trace and fault count", points: 3 }, { criterion: "Accurate OPT trace and fault count", points: 3 }, { criterion: "Accurate LRU trace and fault count", points: 3 }, { criterion: "Correct hit ratios", points: 1 }],
  },
  {
    id: "09-wr-04", subtopicSlug: "9-8-disk-scheduling", marks: 10,
    question: "Disk cylinders are 0–199; the head starts at 50 and moves upward. For requests 82,170,43,140,24,16,190, calculate total movement using LOOK and C-LOOK. Count all movement including the C-LOOK wrap.",
    modelAnswer: "LOOK order: 82,140,170,190,43,24,16. Movement is 32+58+30+20+147+19+8=314 cylinders. C-LOOK order: 82,140,170,190,16,24,43. Movement is 32+58+30+20+174+8+19=341 cylinders, including the wrap from 190 to 16.",
    rubric: [{ criterion: "Correct LOOK service order", points: 2 }, { criterion: "Correct LOOK movement calculation", points: 3 }, { criterion: "Correct C-LOOK service order and wrap", points: 2 }, { criterion: "Correct C-LOOK total", points: 3 }],
  },
  {
    id: "09-wr-05", subtopicSlug: "9-1-operating-system", marks: 5,
    question: "Compare monolithic and microkernel structures, then explain the purpose of dual-mode operation and a system call.",
    modelAnswer: "A monolithic kernel runs many OS services in privileged space, allowing direct internal communication but creating a larger trusted core. A microkernel keeps a smaller privileged core and commonly runs other services in user space, improving isolation while adding communication overhead. Dual-mode operation restricts applications in user mode and reserves privileged operations for kernel mode. A system call is the controlled request that transfers execution to a kernel service.",
    rubric: [{ criterion: "Monolithic structure and tradeoff", points: 1 }, { criterion: "Microkernel structure and tradeoff", points: 1 }, { criterion: "User/kernel mode distinction", points: 2 }, { criterion: "System-call role", points: 1 }],
  },
  {
    id: "09-wr-06", subtopicSlug: "9-6-raid-structure", marks: 10,
    question: "Compare RAID 0, 1, 5, 6 and 10 for minimum disk count, usable capacity for N equal disks of size S, and disk-failure tolerance.",
    modelAnswer: "RAID 0: minimum 2, NS capacity, no tolerated disk failure. RAID 1: minimum 2, approximately NS/2, one disk per mirror pair. RAID 5: minimum 3, (N−1)S, one disk. RAID 6: minimum 4, (N−2)S, two disks. RAID 10: minimum 4, approximately NS/2, with tolerance determined by mirror-pair placement; both disks in one pair failing loses that pair's data. RAID improves availability/performance but is not a backup.",
    rubric: [{ criterion: "RAID 0 and RAID 1 facts", points: 2 }, { criterion: "RAID 5 facts", points: 2 }, { criterion: "RAID 6 facts", points: 2 }, { criterion: "RAID 10 facts", points: 3 }, { criterion: "Backup distinction", points: 1 }],
  },
] as const;
