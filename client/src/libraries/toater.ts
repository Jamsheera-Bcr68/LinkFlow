import toast from "react-hot-toast";
import axios from "axios";

export function getErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
  console.log('from geterrormessage');
  
    if (axios.isAxiosError(error)) {
        console.log('axioserror',error);
        
    const data = error.response?.data as { message?: string | string[] } | undefined;

    if (Array.isArray(data?.message)) {
      return data.message.join(', ');
    }
    if (typeof data?.message === 'string' && data.message.trim()) {
      return data.message;
    }
    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }


  return fallback;
}

export const showToast = (message: string, type: "success" | "error") => {
  if (type == "success")
    toast.success(message, {
      duration: 2000,
      position: "top-right",
    });
  else
    toast.error(message, {
      duration: 2000,
      position: "top-right",
    });
};
