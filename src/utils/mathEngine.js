import { create, all } from "mathjs";

const math = create(all);
let angleMode = "DEG";

export const setAngleMode = (mode) => {
  angleMode = mode;
};
math.import(
  {
    sin: (x) =>
      Math.sin(
        angleMode === "DEG"
          ? math.unit(x, "deg").toNumber("rad")
          : x
      ),

    cos: (x) =>
      Math.cos(
        angleMode === "DEG"
          ? math.unit(x, "deg").toNumber("rad")
          : x
      ),

    tan: (x) =>
      Math.tan(
        angleMode === "DEG"
          ? math.unit(x, "deg").toNumber("rad")
          : x
      ),
  },
  { override: true }
);
export const evaluateExpression = (expression) => {
  try {
    if (!expression || expression.trim() === "") return "";

    const result = math.evaluate(expression);
    return result.toString();
  } catch (error) {
    return "Error";
  }
};
export const mean = (values) => math.mean(values);
export const median = (values) => math.median(values);
export const mode = (values) => math.mode(values);
export const toBinary = (value) => Number(value).toString(2);
export const toOctal = (value) => Number(value).toString(8);
export const toHex = (value) =>

Number(value).toString(16).toUpperCase();

export const vectorAdd = (a, b) => math.add(a, b);
export const vectorDot = (a, b) => math.dot(a, b);

