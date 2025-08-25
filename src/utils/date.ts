import moment from 'moment';

export function formatDate(date: Date, format: string = 'YYYY-MM-DD'): string {
  try {
    return moment(date).format(format);
  } catch (error) {
    console.error('Error formatting date', error);
    return date.toISOString();
  }
}

export function addDays(date: Date, days: number): Date {
  try {
    return moment(date).add(days, 'days').toDate();
  } catch (error) {
    console.error('Error adding days to date', error);
    return date;
  }
}