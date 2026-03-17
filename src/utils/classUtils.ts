
export const mergeClasses = (
  defaultClasses: string,
  customClasses?: string
): string => {
  if (!customClasses) return defaultClasses;
  return `${defaultClasses} ${customClasses}`;
};
