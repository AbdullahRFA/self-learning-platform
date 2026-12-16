import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function ComputerBusLesson() {
  return (
    <TopicLesson
      title="Computer Bus"
      definition="A bus is a communication path that carries data, addresses, or control signals among computer components."
      concept={
        <>
          <p>
            <strong>System bus.</strong> The data bus transfers values between
            CPU, memory, and I/O; it is generally bidirectional, and its width
            is associated with the amount of data transferred per bus operation
            (often called word/transfer width in exam questions). The address
            bus carries the selected address, conventionally from bus master to
            target; with n address lines it can represent 2ⁿ distinct addresses.
            If byte-addressed, that is 2ⁿ bytes. The control bus carries signals
            such as read/write, interrupt, and clock or timing signals.
          </p>
          <p>
            <strong>Arbitration.</strong> When multiple bus masters request a
            shared bus, arbitration selects who may use it. Daisy chaining
            passes a grant along a priority chain, so position affects priority.
            Polling checks devices or requests in sequence; it is simple but can
            add latency. PCI Express (PCIe) is a modern high-speed serial,
            point-to-point interconnect organized in lanes. ISA is a legacy
            parallel expansion bus. USB is a serial peripheral bus standard with
            host-directed communication and defined device/transfer protocols.
          </p>
        </>
      }
      headers={["Signal/path", "Direction / role", "Exam cue"]}
      rows={[
        ["Data bus", "Usually bidirectional payload", "Transfer width"],
        ["Address bus", "Master to selected target", "n lines → 2ⁿ addresses"],
        [
          "Control bus",
          "Read/write, interrupt, timing",
          "Coordinates operation",
        ],
        [
          "Daisy chain",
          "Grant passed device to device",
          "Fixed positional priority",
        ],
        [
          "PCIe / ISA / USB",
          "Serial point-to-point / legacy parallel / peripheral bus",
          "Know purpose and generation",
        ],
      ]}
      diagramTitle="System bus transaction"
      diagram={[
        {
          description: "Address",
          content: (
            <p>
              CPU places a target address on the address bus → memory or I/O
              device is selected.
            </p>
          ),
        },
        {
          description: "Control",
          content: (
            <p>
              Control signals indicate a read operation and coordinate timing.
            </p>
          ),
        },
        {
          description: "Data",
          content: (
            <p>
              Selected device places requested data on the data bus → CPU
              receives it.
            </p>
          ),
        },
        {
          description: "Arbitration",
          content: (
            <p>
              If masters compete, daisy-chain or polling logic determines access
              before transfer.
            </p>
          ),
        },
      ]}
      problem="A byte-addressable computer has 20 address lines. Find its maximum directly addressable memory, using binary units."
      steps={[
        "Number of unique addresses = 2ⁿ = 2²⁰.",
        "Byte addressability means each address names one byte.",
        "2²⁰ bytes = 1,048,576 bytes = 1 MiB.",
      ]}
      answer="1 MiB (2²⁰ bytes), assuming all addresses are usable and the system is byte-addressed."
      code={
        "n address lines → 2^n unique addresses\n20 → 1,048,576 byte addresses = 1 MiB\nData path: CPU ⇄ data bus | CPU → address bus | control signals"
      }
      cards={[
        {
          front: "Which bus determines addressable range?",
          back: "The address bus: n lines represent up to 2ⁿ distinct addresses.",
        },
        {
          front: "Why is the data bus bidirectional?",
          back: "Transfers can carry data into the CPU or out to memory and devices.",
        },
        {
          front: "What does daisy-chain arbitration imply?",
          back: "A grant is passed through devices in order, so a device's position can determine priority.",
        },
      ]}
      tip="For a byte-addressed system, 2ⁿ is a byte count. For word-addressed systems, interpret each address according to the addressed word size."
    />
  );
}
