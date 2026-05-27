/**
 * Converts a number in the range 1 - 3000 into its Spanish text representation.
 * Handcoded with precision for Spanish A1 learners.
 */
export function numberToSpanish(n: number): string {
  if (n === 0) return "cero";
  
  const units = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const teens = ["diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
  const tens = ["", "diez", "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const hundreds = ["", "cien", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

  let result = "";

  // Handle thousands
  if (n >= 1000) {
    const thousandPart = Math.floor(n / 1000);
    if (thousandPart === 1) {
      result += "mil ";
    } else {
      result += units[thousandPart] + " mil ";
    }
    n = n % 1000;
  }

  // Handle hundreds
  if (n >= 100) {
    const hundredPart = Math.floor(n / 100);
    if (hundredPart === 1 && n % 100 !== 0) {
      result += "ciento ";
    } else {
      result += hundreds[hundredPart] + " ";
    }
    n = n % 100;
  }

  // Handle tens and units
  if (n >= 20) {
    const tenPart = Math.floor(n / 10);
    const unitPart = n % 10;
    if (tenPart === 2) {
      if (unitPart === 0) {
        result += "veinte";
      } else {
        result += "veinti" + units[unitPart];
      }
    } else {
      if (unitPart === 0) {
        result += tens[tenPart];
      } else {
        result += tens[tenPart] + " y " + units[unitPart];
      }
    }
  } else if (n >= 10) {
    result += teens[n - 10];
  } else if (n > 0) {
    result += units[n];
  }

  return result.trim().replace(/\s+/g, ' ');
}
