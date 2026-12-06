// @req ARC-013, CTL-003
// Registers the parts of the Neumorphic style that need behaviour, as nh-neumorphic-<part> (partTag).
import { define, partTag } from "../../../src/core/define";
import { NhNeumorphicConfirmHold } from "./confirm-hold";
import { NhNeumorphicDial } from "./dial";
import { NhNeumorphicKeypad } from "./keypad";
import { NhNeumorphicSlider } from "./slider";

export function registerParts(): void {
  define(partTag("neumorphic", "slider"), NhNeumorphicSlider);
  define(partTag("neumorphic", "dial"), NhNeumorphicDial);
  define(partTag("neumorphic", "confirm-hold"), NhNeumorphicConfirmHold);
  define(partTag("neumorphic", "keypad"), NhNeumorphicKeypad);
}
