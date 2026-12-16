import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function HardwareLesson() {
  return (
    <TopicLesson
      title="Computer Hardware Component"
      definition="Hardware comprises the physical components that accept input, process and store data, and produce output."
      concept={
        <>
          <p>
            <strong>Board and startup.</strong> A motherboard connects CPU,
            memory, storage and peripherals. Northbridge/Southbridge describes a
            legacy chipset arrangement: the northbridge traditionally handled
            CPU, memory and high-speed links, while the southbridge handled
            slower I/O. Modern systems integrate many former northbridge
            functions into the CPU or platform controller. BIOS is legacy
            firmware interface; UEFI is its modern firmware successor with
            richer boot and storage capabilities. CMOS battery-backed settings
            retain configuration and clock data on many boards. POST is firmware
            startup self-test before booting the operating system.
          </p>
          <p>
            <strong>Input/output.</strong> OCR converts printed characters to
            machine-readable text; OMR detects marked positions on forms; MICR
            reads magnetized characters on bank cheques to support reliable
            automated processing. Barcode/QR scanners read encoded identifiers.
            POS terminals capture and route sales/payment transactions. Impact
            printers strike a ribbon/media (dot matrix); non-impact printers
            form output without striking the page (laser/inkjet).
          </p>
          <p>
            <strong>Interfaces.</strong> USB is a family of data/power
            specifications; USB-C is a connector shape and does not by itself
            guarantee a particular speed or feature. Thunderbolt can carry
            high-speed data, display and power depending on generation/device.
            HDMI and DisplayPort carry digital audio/video. RJ-45 commonly
            terminates Ethernet twisted-pair cabling. SATA is a storage
            interface; NVMe is a storage protocol commonly carried over PCIe
            lanes, often with lower latency and parallel queues.
          </p>
        </>
      }
      headers={["Device / interface", "Purpose", "Bank or exam cue"]}
      rows={[
        ["MICR", "Reads magnetic characters", "Cheque processing"],
        [
          "OMR / OCR",
          "Detects marks / recognizes text",
          "Answer sheets / document digitization",
        ],
        [
          "POS",
          "Captures sales and payment events",
          "Retail and merchant banking",
        ],
        [
          "SATA / NVMe",
          "Storage interface / protocol",
          "NVMe commonly uses PCIe",
        ],
        [
          "USB-C",
          "Reversible connector type",
          "Connector alone does not specify speed",
        ],
      ]}
      diagramTitle="From input to bank transaction"
      diagram={[
        {
          description: "Capture a source",
          content: (
            <p>
              Cheque characters → MICR; marked form → OMR; printed text → OCR
            </p>
          ),
        },
        {
          description: "Convert to data",
          content: <p>Reader encodes characters or marks for the computer.</p>,
        },
        {
          description: "Process and communicate",
          content: (
            <p>
              CPU and application validate; POS/network interfaces carry
              transaction data.
            </p>
          ),
        },
        {
          description: "Produce output",
          content: (
            <p>
              Display, non-impact receipt printer, or stored transaction record.
            </p>
          ),
        },
      ]}
      problem="A cheque has machine-readable magnetic account characters. Which reader is designed for that input, and what does it stand for?"
      steps={[
        "Identify that the input is specially printed magnetic characters on a cheque.",
        "Select MICR: Magnetic Ink Character Recognition.",
        "The reader converts the character pattern into data for transaction processing.",
      ]}
      answer="MICR (Magnetic Ink Character Recognition)."
      code={
        "Input → reader (MICR / OCR / OMR) → encoded data\nCPU + application → validation and processing\nOutput → display / printer / stored record"
      }
      cards={[
        {
          front: "What does POST do?",
          back: "Firmware performs a startup self-test before handing off to boot software.",
        },
        {
          front: "What is the difference between USB-C and USB speed?",
          back: "USB-C identifies connector shape; negotiated capability depends on device, cable and USB specification.",
        },
        {
          front: "Why is Northbridge/Southbridge called legacy?",
          back: "Modern platforms integrate many former northbridge functions into the processor or platform controller.",
        },
      ]}
      tip="Do not infer USB speed or Thunderbolt support from a USB-C connector alone. Standards evolve, and ports/cables/devices must all support the feature."
    />
  );
}
