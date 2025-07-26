import { Button, type ButtonProps } from "@chakra-ui/react";

interface DispatchReportErrorButtonProps extends ButtonProps {
  onClick: () => void;
}

const DispatchReportErrorButton = ({
  onClick,
  ...otherProps
}: DispatchReportErrorButtonProps) => {
  return (
    <Button
      variant="solid"
      onClick={onClick}
      colorPalette={"blue"}
      {...otherProps}
    >
      Disptach Report Error Event
    </Button>
  );
};

export default DispatchReportErrorButton;
