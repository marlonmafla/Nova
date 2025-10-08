export const numberValidate = (data: any) => {
  const numericPattern = /^\d+$/;
  return numericPattern.test(data);
};
