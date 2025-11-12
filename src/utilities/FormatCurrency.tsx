/*const CURRENCY_FORMATTER = new Intl.NumberFormat(undefined, {
    currency: "USD",
    style: "currency",
  })
  
  export default function formatCurrency(number: number) {
    return CURRENCY_FORMATTER.format(number)
  }*/

const FormatCurrency = (number:number):string => {

  const CURRENCY_FORMATTER = new Intl.NumberFormat(undefined, {
    currency: "USD",
    style: "currency",
  })
  return CURRENCY_FORMATTER.format(number);
  
}

export default FormatCurrency