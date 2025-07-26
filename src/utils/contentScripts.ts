import type { formData as reportErrorFormData} from "@/components/ui/reportErrorEventDataForm/@types";
import type { formData as removeErrorFormData} from "@/components/ui/removeErrorEventDataForm/@types";

const removeEmptyValues = (object: Record<string, unknown>) => {
  return Object.entries(object).reduce((acc, [key, value]:[string, unknown]) => {
    const isEmptyObject = typeof value === "object" && value != null && Object.keys(value).length === 0;
    const isEmptyString = value === ''
    if (!isEmptyObject && !isEmptyString) {
      acc[key] = value;
    }
    return acc;
  }, {} as Record<string, unknown>)
}

export const DispatchReportErrorEvent = async (values: reportErrorFormData) => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });

  let eventData = {
    errorCode: values.errorCode,
    sourceId: values.sourceId,
    fieldId: values.fieldId,
    errorContext: {},
    metaData: {}
  }

  eventData.errorContext = values.errorContext.reduce((errorContextObj: Record<string, string>, errorContextItem, )=>{
    errorContextObj[errorContextItem.Key] = errorContextItem.Value
    return errorContextObj
  }, {})

  eventData.metaData = values.metaData.reduce((metaDataObj: Record<string, string>, metaDataItem, )=>{
    metaDataObj[metaDataItem.Key] = metaDataItem.Value
    return metaDataObj
  }, {})

  eventData = removeEmptyValues(eventData) as any

  if (tab.id) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (eventData) => {
        window.dispatchEvent(
          new CustomEvent("report-error", {
            detail: { ...eventData, timestamp: Date.now() },
          })
        );
      },
      args: [eventData],
    });
  }
};

export const DispatchClearErrorEvent = async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });

  if (tab.id) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        window.dispatchEvent(
          new CustomEvent("clear-all-errors", {
            detail: { timestamp: Date.now() },
          })
        );
      },
    });
  }
};

export const DispatchRemoveErrorEvent = async (values: removeErrorFormData) => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });

  const eventData = removeEmptyValues(values as any) as any

  if (tab.id) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (values) => {
        window.dispatchEvent(
          new CustomEvent("remove-error", {
            detail: { ...values },
          })
        );
      },
      args:[eventData]
    });
  }
};
