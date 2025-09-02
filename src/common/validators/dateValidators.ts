
// Custom transformer for dd-mm-yyyy format
export const parseDateFromDDMMYYYY = ({ value }: { value: any }) => {
  // Si ya es un Date object, devolverlo tal como está

  if (!value) return value;
  if (value instanceof Date) {
    return value;
  }
    // Si no es string, devolver el valor original para que falle la validación
  if (typeof value !== 'string') {
    return value;
  }


  const [day, month, year] = value.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  
  // Validate the date is valid
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date format');
  }
  
  return date;
};