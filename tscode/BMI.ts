function Number(input: unknown): number | null {
  if (typeof input === "number") {
    return input;
  }
  if (typeof input === "string") {
    const parsed = parseFloat(input);
    if (!isNaN(parsed)) return parsed;
  }
  return null;
}

function Calculate(height: unknown, weight: unknown): { bmi: number; category: string } | null {
  console.log("Please enter your height in meters and weight in kilograms.");

  const h = Number(height);
  const w = Number(weight);

  if (h === null || w === null || h <= 0 || w <= 0) {
    console.error("Invalid height or weight.");
    return null;
  }

  const bmi = w / (h * h);

  let category: string;
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return { bmi, category };
}

const result = Calculate("1.53", 68);
if (result) {
  console.log(`BMI: ${result.bmi.toFixed(2)}, Category: ${result.category}`);
}

