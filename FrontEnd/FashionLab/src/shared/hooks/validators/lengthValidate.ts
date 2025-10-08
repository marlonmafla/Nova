export const lengthValidate = (data: any, minLength: number, maxLength?: number) => {
  if (maxLength) return data.length >= minLength && data.length <= maxLength;
  return data.length >= minLength;
};
