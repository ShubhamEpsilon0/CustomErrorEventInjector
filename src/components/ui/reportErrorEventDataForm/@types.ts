export interface formData {
  errorCode: string;
  sourceId: string;
  fieldId: string;
  errorContext: {
    Key: string;
    Value: string;
  }[];
  metaData: {
    Key: string;
    Value: string;
  }[];
}
