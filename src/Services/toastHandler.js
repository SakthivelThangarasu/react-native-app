export const handleToast = (toast, response, message) => {
  if (!toast) {
    console.error("Toast is required.");
    return;
  }
  const { status } = response;

  switch (status) {
    case 200:
      toast({
        severity: "success",
        summary: "Success",
        detail: message || "Successful",
        life: 3000,
      });
      break;
    case 400:
      toast({
        severity: "error",
        summary: "Bad Request",
        detail: message || "Invalid data provided.",
        life: 3000,
      });
      break;
    case 1:
      toast({
        severity: "error",
        summary: "Required",
        detail: message || "Required.",
        life: 3000,
      });
      break;
    case 401:
      toast({
        severity: "warn",
        summary: "Unauthorized",
        detail: message || "You need to log in to perform this action.",
        life: 3000,
      });
      break;
    case 403:
      toast({
        severity: "error",
        summary: "Forbidden",
        detail: message || "You don't have permission to perform this action.",
        life: 3000,
      });
      break;
    default:
      toast({
        severity: "info",
        summary: "Info",
        detail: message || "Something went wrong. Please try again.",
        life: 3000,
      });
      break;
  }
};
