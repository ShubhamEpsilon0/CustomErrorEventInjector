import {
  Container,
  Text,
  VStack,
  // HStack,
  Flex,
  Presence,
} from "@chakra-ui/react";
import { useState } from "react";

import ReportErrorCustomEventDataForm from "../reportErrorEventDataForm/ReportErrorCustomEventDataForm";
import RemoveErrorCustomEventDataForm from "../removeErrorEventDataForm/RemoveErrorCustomEventDataForm";
import { DispatchClearErrorEvent } from "../../../utils/contentScripts";
import DispatchReportErrorButton from "../primitives/buttons/DispatchReportErrorButton";
import DispatchClearErrorButton from "../primitives/buttons/DispatchClearErrorButtton";
import DispatchRemoveErrorButton from "../primitives/buttons/DispatchRemoveErrorButton";

const MainScreen = () => {
  const [formOpen, setFormOpen] = useState<string>("");

  return (
    <Container maxW="100%">
      <VStack minH={"600px"} h="100%" width={"100%"} justifyContent={formOpen === "" ? "center" : "flex-start"} >
        <Text textStyle="3xl" p={4}>
          Custom Event Dispatcher
        </Text>
        <Flex w={"100%"} flexDirection={"column"} >
          <DispatchClearErrorButton
            onClick={() => {
              DispatchClearErrorEvent();
            }}
            marginY={1}
          />
          {formOpen !== "report-error" &&<DispatchReportErrorButton marginY={1} onClick={()=>setFormOpen("report-error")}  />}
          {formOpen !== "remove-error" && <DispatchRemoveErrorButton marginY={1} onClick={()=>setFormOpen("remove-error")}  />}
        </Flex>
        
        <Presence
          present={formOpen === "report-error"}
          animationName={{
            _open: "slide-from-bottom, fade-in",
            _closed: "slide-to-bottom, fade-out",
          }}
          animationDuration="moderate"
        >
          <ReportErrorCustomEventDataForm onClose={()=>setFormOpen("")} />
        </Presence>
        <Presence
          present={formOpen === "remove-error"}
          animationName={{
            _open: "slide-from-bottom, fade-in",
            _closed: "slide-to-bottom, fade-out",
          }}
          animationDuration="moderate"
        >
          <RemoveErrorCustomEventDataForm onClose={()=>setFormOpen("")} />
        </Presence>
      </VStack>
    </Container>
  );
};

export default MainScreen;
