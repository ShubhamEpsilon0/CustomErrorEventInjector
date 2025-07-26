import * as Yup from "Yup";

export const validationSchema = Yup.object({
  sourceId: Yup.string()
    .trim()
    .strict(true)
    .required("Please provide an SourceId / WidgetId.."),
  fieldId: Yup.string().trim().strict(true),
});
