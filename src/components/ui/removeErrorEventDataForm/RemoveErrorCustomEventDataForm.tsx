import { Card, HStack, VStack } from "@chakra-ui/react";
import { Formik, Form } from "formik";

import FieldInput from "../primitives/FieldInput";
import FormHeader from "../primitives/FormHeader";

import { validationSchema } from "./formDataSchema";
import type { formData } from "./@types";
import { DispatchRemoveErrorEvent } from "../../../utils/contentScripts";
import ClearFormButton from "../primitives/buttons/ClearFormButton";
import DispatchRemoveErrorButton from "../primitives/buttons/DispatchRemoveErrorButton";
import EventDisplay from "../EventDisplay/EventDisplay";
import { SanitizeObject } from "../../../utils/sanitizeObject";

const RemoveErrorCustomEventDataForm = ({ onClose }: { onClose: () => void }) => {
  return (
    <Formik<formData>
      initialValues={{
        sourceId: "",
        fieldId: "",
      }}
      validationSchema={validationSchema}
      validateOnBlur
      onSubmit={async (values) => {
        console.log(values)
        await DispatchRemoveErrorEvent(values);
      }}
    >
      {({ handleSubmit, resetForm, values }) => {

        return (
        
        <Form>
          <HStack>
            <EventDisplay EventDetails={SanitizeObject(values)} eventName="remove-error"/>
          <Card.Root w="350px" maxW="600px" justifyContent={"center"}>
            <Card.Header>
              <FormHeader onClose={onClose} />
            </Card.Header>
            <Card.Body>
              <VStack gap="4" w="full">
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
              </VStack>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
              <ClearFormButton onClick={resetForm} />
              <DispatchRemoveErrorButton onClick={handleSubmit} />
            </Card.Footer>
          </Card.Root>
          </HStack>
        </Form>
      )}}
    </Formik>
  );
};

export default RemoveErrorCustomEventDataForm;
