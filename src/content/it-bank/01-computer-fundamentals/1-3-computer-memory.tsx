import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function MemoryLesson() {
  return (
    <TopicLesson
      title="Computer Memory"
      definition="Computer memory and storage retain instructions and data at different speeds, capacities, costs and persistence levels."
      concept={
        <>
          <p>
            <strong>Hierarchy.</strong> Registers → L1/L2/L3 cache → main memory
            → secondary storage generally moves from fastest/smallest/costliest
            per bit to slower/larger/cheaper per bit. Registers, cache and RAM
            are volatile; persistent storage is non-volatile. Cache exploits
            temporal locality (recently used data tends to be reused) and
            spatial locality (nearby addresses tend to be accessed).
          </p>
          <p>
            <strong>Primary memory.</strong> SRAM stores bits with flip-flop
            circuits and needs no refresh while powered; it is fast and costly,
            so often used for cache. DRAM stores charge in capacitors and must
            be refreshed; it is denser and used for main memory. SDRAM
            synchronizes transfers with a clock; DDR transfers data on both
            clock edges. DDR4 and DDR5 are distinct generations with different
            signaling and module compatibility. ROM families include PROM
            (program once), EPROM (UV erasable), EEPROM (electrically erasable)
            and flash (block-erased nonvolatile memory).
          </p>
          <p>
            <strong>Cache.</strong> A hit finds the requested block in cache;
            otherwise a miss fetches it from the next level. Hit ratio = hits /
            accesses; miss ratio = 1 − hit ratio. Direct mapping assigns each
            block one line; fully associative permits any line; set-associative
            permits any line in one indexed set. A common address split is tag |
            set index | block offset.
          </p>
          <p>
            <strong>Disk and optical storage.</strong> HDDs use rotating
            platters with tracks, sectors and cylinders. Average access time ≈
            seek time + average rotational latency + transfer time. Example: 8
            ms seek + 4 ms rotational latency + 1 ms transfer = 13 ms. SSDs use
            NAND flash, controllers and wear leveling. RAID combines drives for
            performance and/or redundancy but RAID itself is not a backup. CDs,
            DVDs and Blu-ray use optical recording with increasing typical
            capacity.
          </p>
        </>
      }
      headers={["Storage", "Speed / volatility", "Typical role"]}
      rows={[
        [
          "Registers",
          "Fastest; volatile",
          "Current operands and control state",
        ],
        ["Cache (SRAM)", "Very fast; volatile", "Recently/nearby used data"],
        ["DRAM", "Main memory; volatile", "Active programs and data"],
        ["HDD / SSD", "Persistent; larger", "Long-term files and applications"],
        [
          "CD / DVD / Blu-ray",
          "Removable optical media",
          "Distribution and archive",
        ],
      ]}
      diagramTitle="Memory hierarchy and cache access"
      diagram={[
        {
          description: "CPU checks the smallest nearby storage",
          content: <p>Registers → L1 → L2 → L3 → DRAM → SSD/HDD</p>,
        },
        {
          description: "A cache hit returns the matching block",
          content: <p>Hit: serve data from cache; count one hit.</p>,
        },
        {
          description: "A cache miss fetches the block",
          content: (
            <p>
              Miss: access next level, install according to mapping/replacement
              policy.
            </p>
          ),
        },
        {
          description: "Estimate effectiveness",
          content: (
            <p>
              Hit ratio = hits ÷ total accesses; miss ratio = 1 − hit ratio.
            </p>
          ),
        },
      ]}
      problem="A cache has 80 hits in 100 accesses. What are the hit and miss ratios?"
      steps={[
        "Hit ratio = 80 / 100 = 0.80 = 80%.",
        "Misses = 100 − 80 = 20; miss ratio = 20 / 100 = 20%.",
      ]}
      answer="Hit ratio 80%; miss ratio 20%."
      code={
        "Mapping example: 64 cache lines, 16-byte blocks\nDirect mapped: line = block_number mod 64\nAddress fields: tag | 6-bit line index | 4-bit byte offset\nSet-associative: index selects set; tag chooses a way"
      }
      cards={[
        {
          front: "What locality reuses a recently accessed item?",
          back: "Temporal locality.",
        },
        {
          front:
            "Which mapping places a memory block in exactly one cache line?",
          back: "Direct mapping.",
        },
        {
          front: "Why does DRAM need refresh?",
          back: "Its capacitor charge leaks, so stored bits must be periodically refreshed.",
        },
      ]}
      tip="Addressable memory with an n-bit byte-address bus is 2ⁿ bytes: for 8 bits, 2⁸ = 256 bytes. For disk access calculations, add the given seek, average rotational latency and transfer times."
    />
  );
}
