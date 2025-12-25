export const NormalizeObject = (object: any[]) : any[] => {
    const normalizedObject = object.map(({Key, Value}) => {
        if (typeof Key === 'string' && typeof Value === "string")
        return {[Key]: Value}
    }).filter((item) => item !== undefined);
    return normalizedObject;
}


export const SanitizeParameter = <T extends { length?: number | (() => number) } | undefined>(
    optionalParam: T,
) => {
    if (!optionalParam) {
        return undefined;
    }

    if (typeof optionalParam.length === 'function') {
        return optionalParam.length() > 0 ? optionalParam : undefined;
    }

    if (typeof optionalParam.length === 'number') {
        return optionalParam.length > 0 ? optionalParam : undefined;
    }

    return undefined;
};

export const SanitizeObject = (EventDetails: any) => {
    if (!EventDetails) {
        return {};
    }

    const normalizedEventDetailEntries = Object.entries(EventDetails).reduce((acc: any, item: any) => {
        if (!Array.isArray(item[1])) {
            acc.push(item);
            return acc;
        }

        const newItem = NormalizeObject(item[1]);
        acc.push([item[0], newItem]);
        return acc;
    }, [])
  return Object.fromEntries(
    normalizedEventDetailEntries.filter((item:any) => SanitizeParameter(item[1] as any)),
  );
}