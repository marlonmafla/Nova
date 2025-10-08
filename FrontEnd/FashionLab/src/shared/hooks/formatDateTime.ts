import { monthsList } from '@/shared/utils/monthsList';

export const formatDateTime = (date: Date) => {
  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return 0;
  }

  const day = String(parsedDate.getDate()).padStart(2, '0');
  const month = parsedDate.getMonth();
  const year = parsedDate.getFullYear();
  const hours = String(parsedDate.getHours()).padStart(2, '0');
  const minutes = String(parsedDate.getMinutes()).padStart(2, '0');
  const seconds = String(parsedDate.getSeconds()).padStart(2, '0');

  return `${day} ${monthsList[month]} ${year}, ${hours}:${minutes}:${seconds}`;
};
