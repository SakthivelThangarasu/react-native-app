// // Services/formHandler.js  This is working code formHandler.js
// import { postData, postOneData } from "./apiRequest";
// import { handleToast } from "./toastHandler";


// export const formHandler = async (modelName, payload, id, method, callback) => {

//   if (!payload || !modelName || !method) {
//     throw new Error("Submission data, modelname or method is missing");
//   }

//   try {
//     let response;

//     if (method === "POST") {
//       response = await postData(modelName, payload);
//     } else if (method === "PUT") {
//       response = await postOneData(modelName, payload, id);
//     }

//     if (response.status === 200 || response.status === 201) {
//       callback?.(null, response.data);
//     } else {
//       callback?.(response, null);
//     }
//   } catch (error) {
//     console.error("Error during submission:", error);
//     callback?.(error, null);
//   }
// };

// export const createSubmitHandler = (options) => {
//   const {
//     endpoint,
//     createMessage = `${options?.resourceName} created successfully!`,
//     updateMessage = `${options?.resourceName} updated successfully!`,
//     customLogic = null,
//     onSuccess = null,
//     setLoading,
//   } = options;


//   return async (values, { resetForm }) => {
//     try {
//       setLoading(true);
//       const isEdit = !!options?.editDataId;
//       const method = isEdit ? "PUT" : "POST";
//       const id = isEdit ? options?.editDataId : null;

//       // Apply any custom logic if provided
//       if (customLogic) {
//         values = await customLogic(values, isEdit);
//       }
//       // throw new Error("Submission data, modelname or method is missing");

//       await formHandler(endpoint, values, id, method, (error, res) => {
//         if (!error) {
//           handleToast(
//             options.toast,
//             { status: 200 },
//             isEdit ? updateMessage : createMessage
//           );

//           if (options.setOpen) options.setOpen(false);
//           if (isEdit && options.setEditDataId) options.setEditDataId(null);

//           // Custom success callback if provided
//           if (onSuccess) onSuccess(res);
//         } else {
//           handleToast(
//             options.toast,
//             { status: 400 },
//             `${error?.response?.data?.message || "Error"}`
//           );
//         }
//       });
//     } catch (error) {
//       setLoading(false);
//       handleToast(
//         options.toast,
//         { status: 400 },
//         `${error?.response?.data?.message || "Error"}`
//       );
//     } finally {
//       setLoading(false);
//     }
//   };
// };









// Services/formHandler.js   This is changed code formHandler.js
import { postData, postOneData } from "./apiRequest";
import { handleToast } from "./toastHandler";


export const formHandler = async (modelName, payload, id, method, callback) => {

  if (!payload || !modelName || !method) {
    throw new Error("Submission data, modelname or method is missing");
  }

  try {
    let response;

    if (method === "POST") {
      response = await postData(modelName, payload);
    } else if (method === "PUT") {
      response = await postOneData(modelName, payload, id);
    }

    if (response.status === 200 || response.status === 201) {
      callback?.(null, response.data);
    } else {
      callback?.(response, null);
    }
  } catch (error) {
    console.error("Error during submission:", error);
    callback?.(error, null);
  }
};

export const createSubmitHandler = (options) => {
  const {
    endpoint,
    createMessage = `${options?.resourceName} created successfully!`,
    updateMessage = `${options?.resourceName} updated successfully!`,
    customLogic = null,
    onSuccess = null,
    setLoading,
  } = options;


  return async (values, { resetForm }) => {
    try {
      setLoading(true);
      const isEdit = !!options?.editDataId;
      const method = isEdit ? "PUT" : "POST";
      const id = isEdit ? options?.editDataId : null;

      // Apply any custom logic if provided
      if (customLogic) {
        values = await customLogic(values, isEdit);
      }
      // throw new Error("Submission data, modelname or method is missing");

      await formHandler(endpoint, values, id, method, (error, res) => {
        if (!error) {
          handleToast(
            options.toast,
            { status: 200 },
            isEdit ? updateMessage : createMessage
          );

          if (options.setOpen) options.setOpen(false);
          if (isEdit && options.setEditDataId) options.setEditDataId(null);

          // Custom success callback if provided
          if (onSuccess) onSuccess(res);
        } else {
          handleToast(
            options.toast,
            { status: 400 },
            `${error?.response?.data?.message || "Error"}`
          );
        }
      });
    } catch (error) {
      setLoading(false);
      handleToast(
        options.toast,
        { status: 400 },
        `${error?.response?.data?.message || "Error"}`
      );
    } finally {
      setLoading(false);
    }
  };
};