const filterIssueFields = <T extends Record<string, any>>(
  issues: T[],
  fields: string[],
): Partial<T>[] => issues.map((issue) => {
    const extracted: Partial<T> = {};

    fields.forEach((field) => {
      const keys = field.split('.');
      let current: any = extracted;

      keys.forEach((key, index) => {
        if (index === keys.length - 1) {
          current[key] = keys.reduce((acc, k) => acc?.[k], issue);
        } else {
          if (!current[key]) {
            current[key] = {};
          }
          current = current[key];
        }
      });
    });

    return extracted;
  });

export default filterIssueFields;
