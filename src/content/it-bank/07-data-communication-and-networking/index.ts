import DataCommunicationLesson from "./7-1-data-communication";
import DigitalTransmissionLesson from "./7-2-digital-transmission";
import LineCodingLesson from "./7-3-line-coding";
import ModulationLesson from "./7-4-modulation-and-demodulation";
import AnalogTransmissionLesson from "./7-5-analog-transmission";
import BandwidthUtilizationLesson from "./7-6-bandwidth-utilization";
import TransmissionMediaLesson from "./7-7-transmission-media";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = false;
export const lessons = {
  "7-1-data-communication": DataCommunicationLesson,
  "7-2-digital-transmission": DigitalTransmissionLesson,
  "7-3-line-coding": LineCodingLesson,
  "7-4-modulation-and-demodulation": ModulationLesson,
  "7-5-analog-transmission": AnalogTransmissionLesson,
  "7-6-bandwidth-utilization": BandwidthUtilizationLesson,
  "7-7-transmission-media": TransmissionMediaLesson,
};
export { mcqs, written };
