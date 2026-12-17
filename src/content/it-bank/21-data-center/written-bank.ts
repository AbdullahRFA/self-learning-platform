export const written = [
  {
    id: "21-wr-01", subtopicSlug: "21-1-data-center", marks: 5,
    question: "Differentiate Tier III and Tier IV data-center infrastructure, and state one limitation of the commonly quoted availability percentages.",
    modelAnswer: "Tier III is concurrently maintainable: planned work on a capacity component or distribution path can be performed without shutting down IT. Tier IV adds fault tolerance against an individual infrastructure fault and is also concurrently maintainable. The often-cited 99.982% and 99.995% values are representative estimates, not guaranteed availability assigned to each certified site; application and operational design also affect service availability.",
    rubric: [{ criterion: "Tier III concurrent maintainability", points: 2 }, { criterion: "Tier IV fault tolerance and concurrent maintainability", points: 2 }, { criterion: "Qualifies percentages as non-guaranteed representative estimates", points: 1 }],
  },
  {
    id: "21-wr-02", subtopicSlug: "21-3-short-questions", marks: 5,
    question: "Compare synchronous and asynchronous replication from a primary data center to a disaster recovery site. Define RPO.",
    modelAnswer: "Synchronous replication waits for a remote commit before acknowledging a write, which can approach zero loss for acknowledged writes but adds latency and link dependency. Asynchronous replication acknowledges at the primary and copies later, allowing replication lag and a possible data gap after disaster. RPO is the maximum tolerable data-loss interval, or how far back recovered data may be.",
    rubric: [{ criterion: "Synchronous mechanism and trade-off", points: 2 }, { criterion: "Asynchronous mechanism and trade-off", points: 2 }, { criterion: "Correct RPO definition", points: 1 }],
  },
  {
    id: "21-wr-03", subtopicSlug: "21-1-data-center", marks: 10,
    question: "Describe power, cooling, fire protection, physical access, and storage choices in a bank data center. Include PUE and distinguish SAN from NAS.",
    modelAnswer: "A UPS bridges short interruptions and conditions power; dual feeds provide alternate paths, while diesel generators support longer outages after startup. Cold-aisle delivery and hot-aisle return/containment reduce air mixing. PUE is total facility energy divided by IT equipment energy; lower values nearer one indicate less overhead, not availability. Fire detection and engineered clean-agent suppression such as FM-200 or installed Novec 1230 systems limit fire damage subject to code and design. Biometric access verifies a physical characteristic, combined with authorization and logs. SAN presents networked block storage; NAS presents shared file-level storage.",
    rubric: [{ criterion: "UPS, feeds, and generator roles", points: 2 }, { criterion: "Hot/cold aisle and containment", points: 1 }, { criterion: "PUE formula and interpretation", points: 2 }, { criterion: "Fire protection and qualification", points: 1 }, { criterion: "Biometric physical access", points: 1 }, { criterion: "SAN vs NAS distinction", points: 3 }],
  },
  {
    id: "21-wr-04", subtopicSlug: "21-2-virtual-machine-vm", marks: 10,
    question: "Explain VM snapshots, cloning, live migration, HA, and vCPU/vRAM allocation. Contrast a VM with a container.",
    modelAnswer: "A snapshot captures a point-in-time disk state and configuration metadata and may rely on a delta chain, so it is not an independent backup. Cloning creates another VM from a source/template. Live migration (such as vMotion) moves a running VM between compatible hosts when prerequisites and resources permit. HA restarts affected VMs on surviving hosts after a failure, rather than guaranteeing uninterrupted execution. vCPU and vRAM are virtual CPU and memory allocations managed by the hypervisor; contention affects performance. A VM runs a guest OS on virtual hardware, while a container isolates application processes and generally shares the host kernel.",
    rubric: [{ criterion: "Snapshot purpose and backup limitation", points: 2 }, { criterion: "Clone", points: 1 }, { criterion: "Live migration and prerequisites", points: 2 }, { criterion: "HA behavior", points: 1 }, { criterion: "vCPU/vRAM allocation", points: 2 }, { criterion: "VM/container distinction", points: 2 }],
  },
];
