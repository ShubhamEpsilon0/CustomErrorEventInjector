import { VStack,  Box, Text } from "@chakra-ui/react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import js from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("json", json);

const EventDisplay = ({EventDetails, eventName}: {EventDetails:Object, eventName: string}) => {
    const formattedJson = JSON.stringify({detail: {...EventDetails, timestamp: Date.now()}}, null, 2);

    const fullCode = `window.dispatchEvent(
  new CustomEvent(
    "${eventName}",
${formattedJson.replace(/^/gm, "    ")}
  )
);`;
    return <Box
      fontFamily="mono"
      overflowX="auto"
      width={"300px"}
      alignSelf={"flex-start"}
      marginTop={"10px"}
    >
      <VStack align="start" bgColor={"black"} color={"white"}>
        <Box bg="#282c34" paddingTop={5} px={4}>
            <Text fontWeight="bold" fontSize="xs" color="white">
                Code Snippet for Dispatching {eventName} Event
            </Text>
        </Box>
        <SyntaxHighlighter
          language="javascript"
          style={oneDark}
          customStyle={{
            width: "100%",
            height: "100%",
            margin: 0,
            borderRadius: "8px",
            padding: "1rem",
            overflow: "auto",
          }}
          wrapLines
        >
          {fullCode}
        </SyntaxHighlighter>
      </VStack>
    </Box>
}

export default EventDisplay