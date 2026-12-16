import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function InterruptsLesson() {
  return (
    <TopicLesson
      title="Interrupts and I/O Transfer"
      definition="An interrupt is an event that causes the processor to suspend its current instruction flow, preserve enough state, and transfer control to a handler."
      concept={
        <>
          <p><strong>Interrupt types.</strong> A maskable hardware interrupt can usually be disabled or deferred by interrupt masks. A non-maskable interrupt (NMI) is reserved for urgent events and is not blocked by the ordinary mask (exact behavior is processor-specific). Software interrupts include intentional system calls/traps and synchronous exceptions caused by the current instruction, such as an invalid operation or page fault.</p>
          <p><strong>Handling sequence.</strong> After completing an instruction or reaching an allowed boundary, the CPU accepts a pending interrupt, saves the return PC and required status/context (commonly on the stack), identifies a handler through an Interrupt Vector Table (IVT) or equivalent vector mechanism, and runs the Interrupt Service Routine (ISR). The ISR services or acknowledges the source, restores saved state, and returns with an interrupt-return instruction.</p>
          <p><strong>Priority.</strong> In a daisy chain, an acknowledge/grant signal passes through devices; position can determine priority. A priority interrupt controller such as the Intel 8259A PIC accepts multiple requests, prioritizes/masks them, and supplies a vector/interrupt identification to the CPU. The specific controller configuration determines details.</p>
          <p><strong>I/O methods.</strong> Programmed I/O has the CPU poll and move data. Interrupt-driven I/O lets the device notify the CPU when attention is needed, but the CPU still transfers data. DMA (Direct Memory Access) lets a controller transfer blocks between device and memory. Cycle stealing transfers one/few bus cycles at a time while briefly delaying CPU memory access; burst mode holds the bus for a block, improving transfer efficiency while pausing CPU bus use.</p>
        </>
      }
      headers={["Technique", "Who moves the data?", "CPU involvement / trade-off"]}
      rows={[
        ["Programmed I/O", "CPU", "Polling consumes CPU time; simple control"],
        ["Interrupt-driven I/O", "CPU", "CPU works until notified, then services and copies data"],
        ["DMA cycle stealing", "DMA controller", "Short transfers interleave; CPU loses occasional bus cycles"],
        ["DMA burst mode", "DMA controller", "Block transfer holds bus; CPU bus access pauses for burst"],
        ["Daisy chain / PIC", "Interrupt priority hardware", "Resolves which requester is acknowledged first"],
      ]}
      diagramTitle="Interrupt handling sequence"
      diagram={[
        { description: "Device requests service", content: <p>A hardware device raises an IRQ; controller records the request and applies mask/priority rules.</p> },
        { description: "CPU accepts and saves context", content: <p>At an allowed boundary, CPU saves return PC/status and required state, commonly on the stack; masks/priority state may change.</p> },
        { description: "Find handler through vector", content: <p>IVT/vector mechanism supplies the ISR address. With a PIC, the controller prioritizes and identifies the request.</p> },
        { description: "Run ISR", content: <p>ISR acknowledges/services the source, transfers or schedules data, and clears the request as required.</p> },
        { description: "Restore and return", content: <p>Restore saved state and execute interrupt return; interrupted code resumes at the saved return point.</p> },
      ]}
      problem="A device must transfer a 4 KiB block to memory while allowing the CPU to do other work. Choose a transfer method and explain what differs between cycle stealing and burst mode."
      steps={["Use DMA so the controller, rather than the CPU, transfers the block between device and memory.", "In cycle stealing, DMA requests individual bus cycles or small groups; CPU execution continues but memory/bus access is delayed intermittently.", "In burst mode, DMA holds the bus long enough to transfer a block; the transfer can be efficient, but CPU bus access waits until the burst ends."]}
      answer="DMA is appropriate. Cycle stealing interleaves transfers with occasional CPU bus delays; burst mode transfers a block continuously while the CPU temporarily gives up the bus."
      code="IRQ → priority/mask decision → save PC/status/context\n→ obtain IVT/vector → execute ISR and acknowledge source\n→ restore context → interrupt return\nDMA: device ↔ controller ↔ memory (CPU configures transfer)"
      codeLanguage="text"
      cards={[
        { front: "What distinguishes an NMI from an ordinary maskable interrupt?", back: "An NMI is not disabled by the ordinary interrupt mask and is reserved for urgent events; exact handling is processor-specific." },
        { front: "What does an IVT contain?", back: "Vector entries that map interrupt identifiers to handler addresses or handler descriptors." },
        { front: "Does interrupt-driven I/O remove CPU data copying?", back: "No. It avoids continuous polling, but CPU typically still services the interrupt and moves data." },
        { front: "How does DMA reduce CPU involvement?", back: "CPU sets up the transfer; the DMA controller performs the block transfer and later notifies completion." },
        { front: "How can daisy-chain priority be biased?", back: "Devices earlier in the grant chain typically receive priority over downstream devices." },
      ]}
      tip="Separate the event type, the interrupt priority mechanism, and the data-transfer method. DMA is an I/O transfer technique, not an interrupt type."
    />
  );
}
