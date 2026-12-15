import DataCommunicationLesson from "./7-1-data-communication";
import DigitalTransmissionLesson from "./7-2-digital-transmission";
import LineCodingLesson from "./7-3-line-coding";
import ModulationLesson from "./7-4-modulation-and-demodulation";
import AnalogTransmissionLesson from "./7-5-analog-transmission";
import BandwidthUtilizationLesson from "./7-6-bandwidth-utilization";
import TransmissionMediaLesson from "./7-7-transmission-media";
import SwitchingLesson from "./7-8-switching";
import TopologyLesson from "./7-9-topology";
import ComputerNetworkLesson from "./7-10-computer-network";
import NetworkComponentsLesson from "./7-11-components-of-a-computer-network";
import NetworkModelsLesson from "./7-12-network-models";
import CongestionControlLesson from "./7-13-congestion-control";
import IpAddressingLesson from "./7-14-ip-addressing";
import ErrorDetectionLesson from "./7-15-error-detection-and-correction";
import ProtocolsLesson from "./7-16-protocols";
import RoutingLesson from "./7-17-advance-networking-routing";
import ModernNetworksLesson from "./7-18-some-others-topics";
import CiscoCommandsLesson from "./7-19-basic-networking-command-cisco";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "7-1-data-communication": DataCommunicationLesson,
  "7-2-digital-transmission": DigitalTransmissionLesson,
  "7-3-line-coding": LineCodingLesson,
  "7-4-modulation-and-demodulation": ModulationLesson,
  "7-5-analog-transmission": AnalogTransmissionLesson,
  "7-6-bandwidth-utilization": BandwidthUtilizationLesson,
  "7-7-transmission-media": TransmissionMediaLesson,
  "7-8-switching": SwitchingLesson,
  "7-9-topology": TopologyLesson,
  "7-10-computer-network": ComputerNetworkLesson,
  "7-11-components-of-a-computer-network": NetworkComponentsLesson,
  "7-12-network-models": NetworkModelsLesson,
  "7-13-congestion-control": CongestionControlLesson,
  "7-14-ip-addressing": IpAddressingLesson,
  "7-15-error-detection-and-correction": ErrorDetectionLesson,
  "7-16-protocols": ProtocolsLesson,
  "7-17-advance-networking-routing": RoutingLesson,
  "7-18-some-others-topics": ModernNetworksLesson,
  "7-19-basic-networking-command-cisco": CiscoCommandsLesson,
};
export { mcqs, written };
