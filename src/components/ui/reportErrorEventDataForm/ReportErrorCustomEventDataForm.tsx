import { Card, HStack, VStack } from "@chakra-ui/react";
import { Formik, Form } from "formik";

import FieldInput from "../primitives/FieldInput";
import FormHeader from "../primitives/FormHeader";
import ContextInput from "./ContextInputComponent";

import { validationSchema } from "./formDataSchema";
import type { formData } from "./@types";
import { DispatchReportErrorEvent } from "../../../utils/contentScripts";
import ClearFormButton from "../primitives/buttons/ClearFormButton";
import DispatchReportErrorButton from "../primitives/buttons/DispatchReportErrorButton";
import EventDisplay from "../EventDisplay/EventDisplay";
import { SanitizeObject } from "../../../utils/sanitizeObject";

const ReportErrorCustomEventDataForm = ({ onClose }: { onClose: () => void }) => {
  return (
    <Formik<formData>
      initialValues={{
        errorCode: "",
        sourceId: "",
        fieldId: "",
        errorContext: [],
        metaData: [],
      }}
      validationSchema={validationSchema}
      validateOnBlur
      onSubmit={async (values) => {
        console.log(values)
        await DispatchReportErrorEvent(values);
      }}
    >
      {({ handleSubmit, resetForm, values }) => {
        return (
        
        <Form>
          <HStack>
            <EventDisplay EventDetails={SanitizeObject(values)} eventName="report-error"/>
          <Card.Root w="350px" maxW="600px" justifyContent={"center"}>
            <Card.Header>
              <FormHeader onClose={onClose} />
            </Card.Header>
            <Card.Body>
              <VStack gap="4" w="full">
                <FieldInput
                  formikName={"errorCode"}
                  label="Error Code"
                  placeHolder="Error Code"
                />
                <FieldInput
                  formikName={"sourceId"}
                  label="Source Id"
                  placeHolder="Source Id"
                />
                <FieldInput
                  formikName={"fieldId"}
                  label="Field Id"
                  placeHolder="Field Id"
                />
                <ContextInput
                  ContextFormikName="errorContext"
                  ContextLabel="Add Error Context?"
                />
                <ContextInput
                  ContextFormikName="metaData"
                  ContextLabel="Add MetaData?"
                />
              </VStack>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
              <ClearFormButton onClick={resetForm} />
              <DispatchReportErrorButton onClick={handleSubmit} />
            </Card.Footer>
          </Card.Root>
          </HStack>
        </Form>
      )}}
    </Formik>
  );
};

export default ReportErrorCustomEventDataForm;
