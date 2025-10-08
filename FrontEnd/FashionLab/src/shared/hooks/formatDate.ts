import { monthsList } from '@/shared/utils/monthsList';

export const formatDate = (date: Date) => {
  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return 0;
  }

  const day = String(parsedDate.getDate()).padStart(2, '0');
  const month = parsedDate.getMonth();
  const year = parsedDate.getFullYear();

  return `${day} ${monthsList[month]} ${year}`;
};
