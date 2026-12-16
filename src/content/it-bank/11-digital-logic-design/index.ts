import NumberSystemLesson from "./11-1-number-system";
import BinaryCodesLesson from "./11-2-binary-codes";
import BooleanAlgebraLesson from "./11-3-boolean-algebra";
import KarnaughMapLesson from "./11-4-karnaugh-map";
import LogicGatesLesson from "./11-5-logic-gates";
import BinaryAdderLesson from "./11-6-binary-adder";
import MultiplexerLesson from "./11-7-multiplexer";
import FlipFlopsLesson from "./11-8-flip-flops";
import EncoderDecoderLesson from "./11-9-encoder-and-decoder";
import RegisterCounterLesson from "./11-10-register-and-counter";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = false;
export const lessons = {
  "11-1-number-system": NumberSystemLesson,
  "11-2-binary-codes": BinaryCodesLesson,
  "11-3-boolean-algebra": BooleanAlgebraLesson,
  "11-4-karnaugh-map": KarnaughMapLesson,
  "11-5-logic-gates": LogicGatesLesson,
  "11-6-binary-adder": BinaryAdderLesson,
  "11-7-multiplexer": MultiplexerLesson,
  "11-8-flip-flops": FlipFlopsLesson,
  "11-9-encoder-and-decoder": EncoderDecoderLesson,
  "11-10-register-and-counter": RegisterCounterLesson,
};
export { mcqs, written };
