import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function FileSystemLesson() {
  return (
    <TopicLesson
      title="File System"
      definition="A file system names, organizes, stores, and retrieves files and directories on a storage volume."
      concept={
        <>
          <p>
            <strong>File-system families.</strong> FAT16 and FAT32 are older
            allocation-table formats with broad compatibility and
            volume/file-size limitations; exFAT is designed for flash media and
            large files. NTFS uses a Master File Table (MFT) for file metadata,
            journaling to help recover consistent metadata after interruption,
            access permissions, and encryption features (such as EFS where
            supported). Linux commonly uses ext3 (journaling), ext4 (extents and
            larger volumes), and XFS (a high-performance journaling file system
            suited to large files and workloads). Features depend on
            implementation and configuration.
          </p>
          <p>
            <strong>Allocation.</strong> Contiguous allocation stores a file in
            adjacent blocks, giving fast sequential and direct access but
            causing external fragmentation and growth difficulty. Linked
            allocation chains blocks, avoiding external fragmentation but making
            random access slow and requiring pointers. Indexed allocation stores
            block addresses in an index; inode-based Unix/Linux systems keep
            metadata and block pointers in an inode. Indexing supports direct
            access but uses index metadata and can incur extra reads.
          </p>
          <p>
            <strong>Directories.</strong> A single-level directory shares one
            namespace; a two-level design gives each user a directory; a tree
            supports hierarchy; an acyclic-graph directory permits shared files
            or subdirectories while preventing cycles (often via links/reference
            management).
          </p>
        </>
      }
      headers={["Method", "Access", "Fragmentation / cost"]}
      rows={[
        [
          "Contiguous",
          "Fast sequential and direct",
          "External fragmentation; hard to grow",
        ],
        [
          "Linked",
          "Sequential is practical; random access is slow",
          "No external fragmentation; pointer overhead",
        ],
        [
          "Indexed / inode",
          "Direct access through index or inode pointers",
          "Index metadata and extra access cost",
        ],
        [
          "NTFS",
          "MFT-based metadata",
          "Journaling, permissions, encryption features",
        ],
        [
          "ext4 / XFS",
          "Linux journaling file systems",
          "Different design and workload trade-offs",
        ],
      ]}
      diagramTitle="File allocation methods"
      diagram={[
        {
          description: "Contiguous allocation",
          content: (
            <p>
              File A: [A][A][A][A] stored in consecutive blocks; directory
              records its start and length.
            </p>
          ),
        },
        {
          description: "Linked allocation",
          content: (
            <p>File B: [B] → [B] → [B] → [B]; each block points to the next.</p>
          ),
        },
        {
          description: "Indexed allocation",
          content: (
            <p>
              Inode/index → block 4, block 11, block 19; blocks need not be
              adjacent.
            </p>
          ),
        },
        {
          description: "Directory hierarchy",
          content: (
            <p>
              Root → user → subject → lesson file. An acyclic graph may add a
              safe shared reference.
            </p>
          ),
        },
      ]}
      problem="A 4 KiB block file uses 1 KiB blocks and indexed allocation. How many data-block addresses must its index contain, ignoring metadata overhead?"
      steps={[
        "Convert file size to KiB: 4 KiB.",
        "Divide by block size: 4 KiB ÷ 1 KiB per block = 4 blocks.",
        "An index must identify each data block.",
      ]}
      answer="Four data-block addresses."
      code={
        "Directory entry → file metadata (e.g., NTFS MFT record or Linux inode)\nMetadata → allocated data blocks\nRead/write request → file-system mapping → device blocks"
      }
      cards={[
        {
          front: "Why can contiguous allocation fragment?",
          back: "Free space can become separated into gaps, making it difficult to find a sufficiently long adjacent run.",
        },
        {
          front: "What is an inode?",
          back: "A Linux file-system metadata structure that describes a file and references its data blocks; the filename is stored in a directory entry.",
        },
        {
          front: "What does journaling provide?",
          back: "It records intended metadata changes so the file system can recover to a consistent state after interruption; it is not a substitute for backup.",
        },
      ]}
      tip="Do not confuse the NTFS MFT with an inode: both organize metadata, but they belong to different file-system designs."
    />
  );
}
